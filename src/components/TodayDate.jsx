const TodayDate = () => {
  return (
    <p className="date">
      Today: {new Date().toLocaleDateString(undefined, { dateStyle: "long" })}
    </p>
  );
};

export default TodayDate;
