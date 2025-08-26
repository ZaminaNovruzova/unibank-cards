import Advantage from "../components/Advantage";
import Button from "../components/Button";
import Card from "../components/Card";
import { bankData } from "../db/data";
const Cards = () => {
  return (
    <section className="cards">
      <div className="container">
        <div className="row">
          <h2>Kartlar</h2>
          <div className="sponsoredCard">
            <div className="cardGif">
              <img src={bankData.sponsoredCard.cardGif} alt="cardGif" />
            </div>
            <div className="cardDetails">
              <div className="detailTitle">
                <h3>{bankData.sponsoredCard.title}</h3>
                <Button link={bankData.sponsoredCard.link} />
              </div>
              <p className="description">{bankData.sponsoredCard.details}</p>
              <div className="advantageList">
                {bankData.sponsoredCard.advantages.map((item, index) => (
                  <Advantage key={index} data={item} />
                ))}
              </div>
            </div>
          </div>
          <h2>Premial kartlar</h2>
          <div className="cardList">
            {bankData.premialCards.map((item, index) => (
              <Card key={index} data={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cards;
