const Advantage = ({ data }) => {
  return (
    <div className="advantage">
      <div className="advImage">
        <i className={data.icon}>IC</i>
      </div>
      <span className="advText">{data.advantage}</span>
    </div>
  );
};

export default Advantage;
