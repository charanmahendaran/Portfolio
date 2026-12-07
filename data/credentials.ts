export type Credential = {
  year: string;
  title: string;
  issuer: string;
  skills: string[];
  certificateUrl?: string;
};

export const credentials: Credential[] = [
  {
    year: "2026",
    title: "Certificate of Presentation",
    issuer: "SCPGCON 2026",
    skills: ["Mine-Bot", "Robotics", "IoT", "Research"],
    certificateUrl: "/images/certificates/SCPGCON.pdf",
  },
  {
    year: "2025",
    title: "Web Design Course For Beginner to Advanced",
    issuer: "Udemy",
    skills: ["Web Design", "HTML", "CSS", "UI"],
    certificateUrl: "/images/certificates/UC-623370af-218b-4df7-ba5f-4fe1dfed6ce2.pdf",
  },
  {
    year: "2025",
    title: "6-Week RISC-V Program",
    issuer: "Samsung",
    skills: ["RISC-V", "Embedded Systems", "VSD Squadron Mini"],
    certificateUrl: "/images/certificates/CharanM_Samsung RISC-V Internship Certificate Samsung VTU.pdf",
  },
  {
    year: "2024",
    title: "System Design Through Verilog",
    issuer: "NPTEL",
    skills: ["Verilog", "Digital Design", "VLSI"],
    certificateUrl: "/images/certificates/System Design Through Verilog.pdf",
  },
  {
    year: "2024",
    title: "Create and Design Digital Products using Canva",
    issuer: "Coursera",
    skills: ["Canva", "Digital Design"],
    certificateUrl: "/images/certificates/Chran_M_Coursera_Canva.pdf",
  },
  {
    year: "2024",
    title: "Build a Full Website using WordPress",
    issuer: "Coursera",
    skills: ["WordPress", "Web Design"],
    certificateUrl: "/images/certificates/Charan_M_Coursera_Wordpress.pdf",
  },
  {
    year: "2024",
    title: "Internet of Things Foundation Certification",
    issuer: "Infosys",
    skills: ["IoT", "Connected Systems"],
    certificateUrl: "/images/certificates/Charan_M_Infosys_IoT_Foundation_Certificate.pdf",
  },
  {
    year: "2024",
    title: "Python Foundation Certification",
    issuer: "Infosys",
    skills: ["Python", "Programming"],
    certificateUrl: "/images/certificates/Charan_M_Infosys_Python_Foundation_Certificate.pdf",
  },
];
