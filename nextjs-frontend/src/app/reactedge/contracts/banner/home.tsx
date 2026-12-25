const promotion = (
  <div className="wrap">
    <h1>Happy dogs.<br /><span>Fresh air.</span></h1>
    <p>Early morning dog walks, seaside adventures and plenty of play. All breeds, all sizes, always welcome.</p>
    <a className="button" href="#walks">Explore my walks <span aria-hidden="true">→</span></a>
  </div>
);

const contract = {
  data: {
    slides: [{ image: { src: "/beach.webp", alt: "Golden retriever running along the beach" }, jsx: promotion }],
    settings: {
      mode: { desktop: "static", tablet: "static", mobile: "static" },
      imageWidth: 1939,
      imageHeight: 811,
    },
  },
};
export default contract;
