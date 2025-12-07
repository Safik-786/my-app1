
function page() {
  return (
    <div>
      <h1>parallel roots page</h1>
    </div>
  )
}

export default page



// ⭐ Why Parallel Routes Are Useful
// 1. Render multiple independent views side by side

// Example:

// Left side → User list
// Right side → User details
// Both load independently.

// app/
//   dashboard/
//     layout.jsx
//     @main/page.jsx
//     @analytics/page.jsx
//     @users/page.jsx


// Ideal for Dashboards
// Dashboards often have:
// Sidebar
// Header
// Main content
// Notifications panel
// Activity feed
// Parallel routes can load all these independently.