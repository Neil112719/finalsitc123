import { Link } from "react-router-dom";
import "./styles/directoryPage.css";

function DirectoryPage() {
  const projects = [
    {
        title: "Firebase Order Kiosk",
        description:
            "A food ordering kiosk where customers submit orders and cashiers process them using reference numbers.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "CRUD"],
        path: "/projects/order-kiosk",
        theme: "red",
    },
    {
        title: "Queue Number System",
        description:
            "A queue management system where users get queue numbers and staff call, serve, skip, or cancel queues.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Realtime"],
        path: "/projects/queue-number-system",
        theme: "blue",
    },
    {
        title: "Simple Reservation System",
        description:
            "A reservation app where users book resources or appointments and staff manage approval, schedules, and history.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Reservation"],
        path: "/projects/reservation-system",
        theme: "purple",
    },
    {
        title: "Library Borrow Request System",
        description:
            "A library app where users request to borrow books and librarians manage approvals, releases, returns, and history.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase","CRUD", "Library"],
        path: "/projects/library-borrow-system",
        theme: "green",
    },
    {
        title: "Lost and Found Board",
        description:
            "A lost and found app where users can post lost or found items, search records, filter by type or status, and mark items as claimed.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "CRUD", "Lost and Found"],
        path: "/projects/lost-and-found-board",
        theme: "blue",
    },
    {
        title: "Class Attendance Checker",
        description:
            "A class attendance app where teachers can manage students, mark daily attendance, and view attendance history using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "CRUD",  "Attendance"],
        path: "/projects/class-attendance-checker",
        theme: "purple",
    },
    {
        title: "Voting and Poll System",
        description:
            "A voting app where users can create polls, vote on choices, view real-time results, and review poll history using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "CRUD", "Voting"],
        path: "/projects/voting-poll-system",
        theme: "orange",
    },
    {
        title: "Simple Help Desk Ticketing System",
        description:
            "A help desk app where users submit support tickets and staff manage ticket status, priority, notes, and history using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Help Desk"],
        path: "/projects/help-desk-ticketing-system",
        theme: "teal",
    },
    {
        title: "Laundry Service Tracker",
        description:
            "A laundry tracking app where customers submit laundry orders and staff update washing, drying, ready, claimed, and cancelled statuses using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Laundry"],
        path: "/projects/laundry-service-tracker",
        theme: "cyan",
    },
    {
        title: "Parking Slot Monitor",
        description:
            "A parking monitoring app where staff manage parking slots, update slot availability, and view real-time parking status using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Parking"],
        path: "/projects/parking-slot-monitor",
        theme: "slate",
    },
    {
        title: "Event Registration App",
        description:
            "An event registration app where admins create events, participants register, and organizers track registrations using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Events"],
        path: "/projects/event-registration-app",
        theme: "purple",
    },
    {
        title: "Canteen Pre-Order App",
        description:
            "A canteen pre-order app where staff manage menu items, customers submit food orders, and canteen staff update order status using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Canteen"],
        path: "/projects/canteen-pre-order-app",
        theme: "orange",
    },
    {
        title: "Room Borrowing System",
        description:
            "A room borrowing app where staff manage rooms, users request room reservations, and staff approve or update borrowing status using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Rooms"],
        path: "/projects/room-borrowing-system",
        theme: "blue",
    },
    {
        title: "Equipment Borrowing App",
        description:
            "An equipment borrowing app where staff manage equipment, users request items, and staff approve, release, return, or cancel borrowing records using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Equipment"],
        path: "/projects/equipment-borrowing-app",
        theme: "indigo",
    },
    {
        title: "Simple Delivery Tracker",
        description:
            "A delivery tracking app where staff create delivery records, riders update delivery status, and customers check their order using a tracking code.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Delivery"],
        path: "/projects/simple-delivery-tracker",
        theme: "teal",
    },
    {
        title: "Anonymous Suggestion Box",
        description:
            "An anonymous suggestion app where users submit suggestions without names, and staff review, update, and manage suggestion records using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Suggestions"],
        path: "/projects/anonymous-suggestion-box",
        theme: "purple",
    },
    {
        title: "Mini Auction and Bidding App",
        description:
            "A simple auction app where sellers create auction items, users place bids, and staff manage auction status and winning bids using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Auction"],
        path: "/projects/mini-auction-bidding-app",
        theme: "amber",
    },
    {
    title: "Repair Service Tracker",
    description:
        "A repair tracking app where customers submit repair requests, staff update repair progress, and users check status using a ticket code.",
    tags: ["HTML", "CSS", "JavaScript", "Firebase", "Repair"],
    path: "/projects/repair-service-tracker",
    theme: "slate",
    },
    {
        title: "Community Pantry Inventory",
        description:
            "A pantry inventory app where staff record donated items, update stock levels, track availability, and manage pantry item history using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Inventory"],
        path: "/projects/community-pantry-inventory",
        theme: "emerald",
    },
    {
        title: "Cafe Music Request App",
        description:
            "A cafe music request app where customers request songs, staff manage the request queue, and played songs are stored in history using Firebase.",
        tags: ["HTML", "CSS", "JavaScript", "Firebase", "Music"],
        path: "/projects/cafe-music-request-app",
        theme: "rose",
    }

  ];

  return (
    <main className="directory-page">
      <section className="directory-hero">
        <div>
          <span className="directory-label">Student Final Projects</span>
          <h1>Project Directory</h1>
          <p>
            Select a project to view its sample application, instructions, and
            required features.
          </p>
        </div>
      </section>

      <section className="directory-grid">
        {projects.map((project) => (
          <article
            className={`directory-card ${project.theme}`}
            key={project.path}
          >
            <div className="directory-card-content">
              <span className="directory-project-type">Project</span>

              <h2>{project.title}</h2>
              <p>{project.description}</p>

              <div className="directory-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <Link className="directory-open-btn" to={project.path}>
              Open Project
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}

export default DirectoryPage;