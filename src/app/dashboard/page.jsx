// app/dashboard/page.jsx
export default async function DashboardPage() {
  await new Promise((resolve) => setTimeout(resolve, 3000)); // simulate delay
  return <h1>This is Dashboard Page...</h1>;
}
