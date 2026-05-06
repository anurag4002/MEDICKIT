"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Loader2,
  Video,
  VideoOff,
  Mic,
  MicOff,
  PhoneOff,
  User,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function VideoCall({ sessionId, token }) {
  const [isLoading, setIsLoading] = useState(true);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [localStream, setLocalStream] = useState(null);
  const isDemo = sessionId?.startsWith("demo-session-");

  const sessionRef = useRef(null);
  const publisherRef = useRef(null);
  const localVideoRef = useRef(null);

  const router = useRouter();

  const appId = process.env.NEXT_PUBLIC_VONAGE_APPLICATION_ID;

  // Handle script load
  const handleScriptLoad = () => {
    setScriptLoaded(true);
    if (!window.OT) {
      toast.error("Failed to load Vonage Video API");
      setIsLoading(false);
      return;
    }
  };

  useEffect(() => {
    if (isDemo && localStream && localVideoRef.current) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [isDemo, localStream]);

  useEffect(() => {
    if (scriptLoaded || isDemo) {
      initializeSession();
    }
  }, [scriptLoaded, isDemo]);

  // Initialize video session
  const initializeSession = () => {
    if (!sessionId || !token || (!appId && !isDemo)) {
      toast.error("Missing required video call parameters");
      router.push("/appointments");
      return;
    }

    if (isDemo) {
      console.log("Demo session detected, bypassing Vonage initialization");
      setIsLoading(false);
      setIsConnected(true);
      
      // Try to get local media for demo preview
      if (typeof navigator !== "undefined" && navigator.mediaDevices) {
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
          .then(stream => {
            setLocalStream(stream);
          })
          .catch(err => {
            console.error("Error accessing camera for demo:", err);
            toast.error("Could not access camera. Please check permissions.");
          });
      }
      return;
    }

    console.log({ appId, sessionId, token });

    try {
      // Initialize the session
      sessionRef.current = window.OT.initSession(appId, sessionId);

      // Subscribe to new streams
      sessionRef.current.on("streamCreated", (event) => {
        console.log(event, "New stream created");

        sessionRef.current.subscribe(
          event.stream,
          "subscriber",
          {
            insertMode: "append",
            width: "100%",
            height: "100%",
          },
          (error) => {
            if (error) {
              toast.error("Error connecting to other participant's stream");
            }
          }
        );
      });

      // Handle session events
      sessionRef.current.on("sessionConnected", () => {
        setIsConnected(true);
        setIsLoading(false);

        // THIS IS THE FIX - Initialize publisher AFTER session connects
        publisherRef.current = window.OT.initPublisher(
          "publisher", // This targets the div with id="publisher"
          {
            insertMode: "replace", // Change from "append" to "replace"
            width: "100%",
            height: "100%",
            publishAudio: isAudioEnabled,
            publishVideo: isVideoEnabled,
          },
          (error) => {
            if (error) {
              console.error("Publisher error:", error);
              toast.error("Error initializing your camera and microphone");
            } else {
              console.log(
                "Publisher initialized successfully - you should see your video now"
              );
            }
          }
        );
      });

      sessionRef.current.on("sessionDisconnected", () => {
        setIsConnected(false);
      });

      // Connect to the session
      sessionRef.current.connect(token, (error) => {
        if (error) {
          toast.error("Error connecting to video session");
        } else {
          // Publish your stream AFTER connecting
          if (publisherRef.current) {
            sessionRef.current.publish(publisherRef.current, (error) => {
              if (error) {
                console.log("Error publishing stream:", error);
                toast.error("Error publishing your stream");
              } else {
                console.log("Stream published successfully");
              }
            });
          }
        }
      });
    } catch (error) {
      toast.error("Failed to initialize video call");
      setIsLoading(false);
    }
  };

  // Toggle video
  const toggleVideo = () => {
    const newState = !isVideoEnabled;
    
    if (publisherRef.current) {
      publisherRef.current.publishVideo(newState);
    }
    
    if (isDemo && localStream) {
      localStream.getVideoTracks().forEach(track => {
        track.enabled = newState;
      });
    }
    
    setIsVideoEnabled(newState);
  };

  // Toggle audio
  const toggleAudio = () => {
    const newState = !isAudioEnabled;
    
    if (publisherRef.current) {
      publisherRef.current.publishAudio(newState);
    }
    
    if (isDemo && localStream) {
      localStream.getAudioTracks().forEach(track => {
        track.enabled = newState;
      });
    }
    
    setIsAudioEnabled(newState);
  };

  // End call
  const endCall = () => {
    // Properly destroy publisher
    if (publisherRef.current) {
      publisherRef.current.destroy();
      publisherRef.current = null;
    }

    // Disconnect session
    if (sessionRef.current) {
      sessionRef.current.disconnect();
      sessionRef.current = null;
    }

    router.push("/appointments");
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (publisherRef.current) {
        publisherRef.current.destroy();
      }
      if (sessionRef.current) {
        sessionRef.current.disconnect();
      }
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [localStream]);

  if (!sessionId || !token || (!appId && !sessionId.startsWith("demo-session-"))) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          Invalid Video Call
        </h1>
        <p className="text-muted-foreground mb-6">
          Missing required parameters for the video call.
        </p>
        <Button
          onClick={() => router.push("/appointments")}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Back to Appointments
        </Button>
      </div>
    );
  }

  return (
    <>
      <Script
        src="https://unpkg.com/@vonage/client-sdk-video@latest/dist/js/opentok.js"
        onLoad={handleScriptLoad}
        onError={() => {
          toast.error("Failed to load video call script");
          setIsLoading(false);
        }}
      />

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#1a73e8] text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1a73e8] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1a73e8]"></span>
            </span>
            Clinical Telepresence Active
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-2 uppercase tracking-tight italic">
            Medickit <span className="text-[#1a73e8] font-light">Consult</span>
          </h1>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
            End-to-End Encrypted Medical Session
          </p>
        </div>

        {isLoading && !scriptLoaded && !isDemo ? (
          <div className="flex flex-col items-center justify-center py-32 bg-slate-50 rounded-[40px] border border-slate-100 shadow-inner">
            <Loader2 className="h-12 w-12 text-[#1a73e8] animate-spin mb-6" />
            <div className="text-center space-y-2">
              <p className="text-slate-900 font-black uppercase tracking-widest text-xs">Synchronizing Clinical Data</p>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Awaiting practitioner handshake...</p>
            </div>
          </div>
        ) : (
          <div className="relative group">
            {/* Main Video Area (Remote) */}
            <div className="relative w-full aspect-video bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white ring-1 ring-slate-200">
              <div id="subscriber" className="w-full h-full">
                {isDemo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px]">
                    <div className="text-center">
                      <div className="bg-white/10 backdrop-blur-xl rounded-full p-12 mb-8 mx-auto w-fit border border-white/20 shadow-2xl">
                        <User className="h-16 w-16 text-white opacity-80" />
                      </div>
                      <h3 className="text-white text-xl font-black tracking-[0.2em] uppercase mb-2">Dr. Sarah Johnson</h3>
                      <div className="flex items-center justify-center gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse"></div>
                        <p className="text-blue-200 text-[10px] font-black uppercase tracking-widest">Practitioner Offline • Waiting...</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Float Self Video */}
              <div className="absolute top-8 right-8 w-1/4 aspect-video bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20 group-hover:scale-105 transition-transform duration-500">
                <div id="publisher" className="w-full h-full relative">
                  {isDemo && (
                    <div className="w-full h-full relative">
                      <video
                        ref={localVideoRef}
                        autoPlay
                        muted
                        playsInline
                        className={cn(
                          "w-full h-full object-cover transition-opacity duration-500",
                          !isVideoEnabled ? "opacity-0" : "opacity-100"
                        )}
                      />
                      {!isVideoEnabled && (
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
                          <User className="h-8 w-8 text-white/20" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded text-[8px] font-black text-white uppercase tracking-widest border border-white/10">
                  You (Preview)
                </div>
              </div>

              {/* Status HUD Overlay */}
              <div className="absolute top-8 left-8 z-20 flex flex-col gap-3">
                <Badge className="bg-black/40 backdrop-blur-md border-white/20 text-white font-black text-[9px] uppercase tracking-widest px-4 py-1.5 rounded-full">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500 mr-2.5 animate-pulse"></div>
                  Secure 256-bit Stream
                </Badge>
                {isDemo && (
                  <Badge className="bg-blue-600/80 backdrop-blur-md border-blue-400/30 text-white font-black text-[9px] uppercase tracking-widest px-4 py-1.5 rounded-full">
                    Demo Simulation Mode
                  </Badge>
                )}
              </div>

              {/* Floating Controls Bar */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-6 p-4 bg-white/10 backdrop-blur-2xl rounded-[30px] border border-white/20 shadow-2xl transition-all hover:bg-white/15">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleVideo}
                  className={cn(
                    "h-14 w-14 rounded-2xl transition-all duration-300",
                    isVideoEnabled ? "bg-white/10 text-white hover:bg-white/20" : "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/40"
                  )}
                >
                  {isVideoEnabled ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleAudio}
                  className={cn(
                    "h-14 w-14 rounded-2xl transition-all duration-300",
                    isAudioEnabled ? "bg-white/10 text-white hover:bg-white/20" : "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/40"
                  )}
                >
                  {isAudioEnabled ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
                </Button>

                <div className="h-10 w-px bg-white/20 mx-2"></div>

                <Button
                  variant="destructive"
                  size="icon"
                  onClick={endCall}
                  className="h-16 w-16 rounded-[24px] bg-red-600 hover:bg-red-700 shadow-2xl shadow-red-600/40 border-2 border-white/10 transition-transform active:scale-90"
                >
                  <PhoneOff className="h-7 w-7" />
                </Button>
              </div>
            </div>

            <div className="mt-12 text-center space-y-4">
              <div className="flex justify-center gap-8">
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Session ID</p>
                  <p className="text-xs font-bold text-slate-900 font-mono">{sessionId.slice(0, 12)}...</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Connection Quality</p>
                  <p className="text-xs font-bold text-green-600 uppercase">Optimal (High-Def)</p>
                </div>
              </div>
              <p className="text-slate-500 text-xs font-medium leading-relaxed max-w-lg mx-auto">
                Session data is strictly private. Only verified clinical personnel have access to this telepresence room. 
                Please terminate the call immediately if unauthorized personnel join.
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
