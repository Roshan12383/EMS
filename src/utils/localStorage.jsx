
const employees = [
  {
    "id": 1,
    "firstname": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Finish report",
        "description": "Prepare the monthly sales report",
        "date": "2025-09-30",
        "category": "Work",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team meeting",
        "description": "Attend the weekly sync-up",
        "date": "2025-10-01",
        "category": "Meeting",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Update documentation",
        "description": "Revise API documentation",
        "date": "2025-10-02",
        "category": "Documentation",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ],
    "taskCount": {
      "active": 2,
      "newTask": 2,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 2,
    "firstname": "Ishita",
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Bug fix",
        "description": "Fix login validation issue",
        "date": "2025-09-29",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Code review",
        "description": "Review pull requests from teammates",
        "date": "2025-09-30",
        "category": "Review",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Deploy feature",
        "description": "Deploy new authentication service",
        "date": "2025-10-01",
        "category": "Deployment",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ],
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 3,
    "firstname": "Kabir",
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Research",
        "description": "Explore new testing frameworks",
        "date": "2025-09-29",
        "category": "Learning",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Presentation",
        "description": "Prepare slides for project demo",
        "date": "2025-09-30",
        "category": "Presentation",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Follow-up emails",
        "description": "Send feedback to clients",
        "date": "2025-10-02",
        "category": "Communication",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskCount": {
      "active": 1,
      "newTask":2,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 4,
    "firstname": "Meera",
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Database backup",
        "description": "Run weekly DB backup",
        "date": "2025-09-29",
        "category": "Maintenance",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Onboarding",
        "description": "Guide new intern through setup",
        "date": "2025-09-30",
        "category": "Training",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Performance check",
        "description": "Optimize API response times",
        "date": "2025-10-01",
        "category": "Optimization",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      }
    ],
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 5,
    "firstname": "Rohan",
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "title": "Design review",
        "description": "Review homepage UI updates",
        "date": "2025-09-28",
        "category": "Design",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": true
      },
      {
        "title": "Testing",
        "description": "Write test cases for checkout flow",
        "date": "2025-09-30",
        "category": "Testing",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Security audit",
        "description": "Run vulnerability scan",
        "date": "2025-10-01",
        "category": "Security",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ],
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 0,
      "failed": 1
    }
  }
];


const admin = [
  {
    "id": 1,
    "email": "admin@example.com",
    "password": "admin123"
  }
];

export const setLocalStorage=()=>{
   localStorage.setItem('employees',JSON.stringify(employees));
   localStorage.setItem('admin',JSON.stringify(admin));
}

export const getLocalStorage=()=>{
    const employees=JSON.parse(localStorage.getItem('employees'));
    const admin=JSON.parse(localStorage.getItem('admin'));
    return{employees,admin};
}
