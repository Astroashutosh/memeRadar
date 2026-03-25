import { useEffect, useRef } from "react";
import usePageCSS from "../../hooks/usePageCSS";
import { downloadElementAsPdf } from "../../utils/pdfDownload";
import { useParams } from "react-router-dom";
function CertificateDownload() {
  usePageCSS("assets/certificate.css");

  const certRef = useRef<HTMLDivElement>(null);
  const { rank } = useParams();

  const today = new Date().toLocaleDateString("en-GB");
  useEffect(() => {
    const timer = setTimeout(() => {
      if (certRef.current) {
        downloadElementAsPdf(certRef.current, "certificate.pdf");
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div ref={certRef} className="rank-certificate-wrapper">
        <img
          src={`${import.meta.env.BASE_URL}img/certificate/rank-certificate-bg.png`}
          width="100%"
        />



        <div className="rank-name">-</div>

        <div className="rank-achieved-text ">
          {rank ? `${rank}` : "-"}
        </div>

        <div className="rank-achieved-date">
          {today}
        </div>
      </div>
    </>
  );
}

export default CertificateDownload;
