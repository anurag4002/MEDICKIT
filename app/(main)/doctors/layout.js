export const metadata = {
  title: "Find Doctors - Medickit",
  description: "Browse and book appointments with top healthcare providers",
};

export default async function DoctorsLayout({ children }) {
  return (
    <div className="bg-white min-h-screen">
      {children}
    </div>
  );
}
