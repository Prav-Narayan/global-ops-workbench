type CaseCardProp = {
  id: string;
  type: string;
  priority: string;
  status: string;
};

function CaseCard({ id, type, priority, status }: CaseCardProp) {
  return (
    <div className="case-row">
     <p>{id}</p>
  <p>{type}</p>
  <p>{priority}</p>
  <p>{status}</p>
    </div>
  );
}
export default CaseCard;
