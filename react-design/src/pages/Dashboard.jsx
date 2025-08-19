import Card from "../components/ui/Card";

export default function Dashboard() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card title="Stats" content="Placeholder for Stats" />
      <Card title="Recent Activity" content="Placeholder for activity logs" />
      <Card title="Overview" content="Some overview metrics here" />
    </div>
  );
}
