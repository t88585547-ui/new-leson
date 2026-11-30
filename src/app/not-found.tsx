import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";

export const metadata: Metadata = {
  title: "ไม่พบหน้า",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header onHome={false} />
      <main id="main" className="not-found">
        <span id="top" />
        <div className="container">
          <p className="not-found__code" aria-hidden="true">404</p>
          <h1 className="not-found__title">ไม่พบหน้าที่คุณค้นหา</h1>
          <p className="not-found__text">ลองตรวจสอบลิงก์ หรือกลับไปที่หน้าแรก</p>
          <a className="btn btn--primary" href="/">กลับหน้าแรก</a>
        </div>
      </main>
      <Footer />
    </>
  );
}
