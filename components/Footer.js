export default function Footer() {
  return (
    <footer className="bg-atlNavy text-white mt-10">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} ATL Technology. All rights reserved.</p>
        <p className="text-atlGold">Secure • Reliable • Scalable</p>
      </div>
    </footer>
  );
}