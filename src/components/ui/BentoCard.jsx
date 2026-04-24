const BentoCard = ({ title, children, className = '' }) => (
  <article className={`neu-card p-4 ${className}`}>
    <h3 className="mb-2 text-lg">{title}</h3>
    {children}
  </article>
);

export default BentoCard;
