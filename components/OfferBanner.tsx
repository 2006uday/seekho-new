"use client";

export default function OfferBanner() {
  const handleConsultClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("open-consultation"));
  };

  return (
    <div className="offer" role="region" aria-label="Offer">
      <div className="track">
        <span>
          Free demo class and free counseling call. Seats are limited in each batch.{" "}
          <a href="#consult" onClick={handleConsultClick}>
            Book a free consultation
          </a>
        </span>
        <span className="dup" aria-hidden="true">
          Free demo class and free counseling call. Seats are limited in each batch.{" "}
          <a href="#consult" tabIndex={-1} onClick={handleConsultClick}>
            Book a free consultation
          </a>
        </span>
      </div>
    </div>
  );
}
