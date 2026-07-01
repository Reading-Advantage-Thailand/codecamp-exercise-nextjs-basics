import { Metadata } from "next";

// 1. Add Metadata for the About page (Task 1)
export const metadata: Metadata = {
  title: "About Me | My Profile",
  description: "This is my about page",
};

export default function AboutPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>About Me</h1>
      
      {/* 1. เขียนประวัติแนะนำตัว (โจทย์ข้อที่ 1) */}
      <p style={{ marginTop: "10px" }}>
       "ฉันกำลังเรียนรู้การพัฒนาเว็บไซต์ด้วย Next.js และมุ่งมั่นที่จะพัฒนาทักษะการเขียนโปรแกรมให้ดีขึ้นในทุกๆ วัน" 
      </p> 
      <p style={{marginTop: "10px"}}>
        ("I am learning web development with Next.js and am committed to improving my coding skills every day.")

      </p>

      {/* 2. ใส่รายการทักษะที่ทำเป็นข้อๆ (โจทย์ข้อที่ 2) */}
      <h3 style={{ marginTop: "20px" }}>My Skills</h3>
      <ul style={{ paddingLeft: "20px", marginTop: "5px" }}>
        <li>HTML & CSS Basics</li>
        <li>JavaScript (ES6+)</li>
        <li>Git & GitHub Basics</li>
        <li>Next.js Framework</li>
      </ul>
    </div>
  );
}