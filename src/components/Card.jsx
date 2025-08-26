import Button from "../components/Button";

const Card = ({ data }) => {
  return (
    <div className="cardBox">
      <div className="cardImage">
        <img src={data.image} alt={data.title} />
      </div>
      <div className="cardInfo">
        <h2>{data.title}</h2>
        <p>{data.details}</p>
        <Button link={data.link} />
      </div>
    </div>
  );
};

export default Card;
