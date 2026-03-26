function Entity({ entityName, healthPercentage }) {
  return (
    <div className="entity-card">
      <h2>{entityName} Health</h2>
      <div className="healthbar">
        <div 
          style={{ width: healthPercentage + "%" }} 
          className="healthbar__value"
        ></div>
      </div>
    </div>
  );
}
export default Entity;