export default function Page() {
  return (
    <div style={{ 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      height: "100vh",
      backgroundColor: "#000"
    }}>
      <img 
        src="/absen.jpg" 
        alt="Absen" 
        style={{ maxWidth: "100%", maxHeight: "100%" }} 
      />
    </div>
  );
}