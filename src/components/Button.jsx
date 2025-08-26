const Button = ({ link }) => {
  return (
    <a href={link} target="_blank" className="viewMore">
      Ətraflı
      <span>
        <i className="fa-solid fa-arrow-right"></i>
      </span>
    </a>
  );
};

export default Button;
