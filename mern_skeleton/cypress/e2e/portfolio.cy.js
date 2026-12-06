describe("Portfolio visitor journey", () => {
  it("lets a guest browse the portfolio and send a contact message", () => {
    cy.intercept("GET", "**/api/projects", {
      statusCode: 200,
      body: [
        {
          _id: "project-1",
          name: "Cypress Portfolio Project",
          description: "A project returned by the test API.",
          role: "Frontend development",
          outcome: "A responsive portfolio project.",
          image: "/img/project_1.png",
        },
      ],
    }).as("getProjects");

    cy.intercept("GET", "**/api/qualifications", {
      statusCode: 200,
      body: [
        {
          _id: "qualification-1",
          school: "Cypress Test College",
          program: "Software Engineering",
          years: "2025 – Present",
          location: "Ontario",
        },
      ],
    }).as("getQualifications");

    cy.intercept("GET", "**/api/services", {
      statusCode: 200,
      body: [
        {
          _id: "service-1",
          title: "Web Development",
          description: "Responsive websites for small businesses.",
        },
      ],
    }).as("getServices");

    cy.intercept("POST", "**/api/contacts", {
      statusCode: 201,
      body: { success: true },
    }).as("submitContact");

    cy.visit("/");
    cy.get('[role="dialog"]')
      .contains("button", "View as guest")
      .click();

    cy.get("#hero-title").should("contain.text", "Building digital");
    cy.screenshot("portfolio-home-guest", { capture: "viewport" });

    cy.get('nav[aria-label="Main navigation"]').contains("About").click();
    cy.location("pathname").should("eq", "/about");
    cy.get("main h1").should("contain.text", "About Me");

    cy.get('nav[aria-label="Main navigation"]').contains("Education").click();
    cy.wait("@getQualifications");
    cy.get("main h1").should("contain.text", "My Education");
    cy.contains("Cypress Test College").should("be.visible");

    cy.get('nav[aria-label="Main navigation"]').contains("Projects").click();
    cy.wait("@getProjects");
    cy.get("main h1").should("contain.text", "My Projects");
    cy.contains("Cypress Portfolio Project").should("be.visible");

    cy.get('nav[aria-label="Main navigation"]').contains("Services").click();
    cy.wait("@getServices");
    cy.get("main h1").should("contain.text", "My Services");
    cy.contains("Web Development").should("be.visible");

    cy.get('nav[aria-label="Main navigation"]').contains("Contact").click();
    cy.get("#firstName").type("Taylor");
    cy.get("#lastName").type("Tester");
    cy.get("#phone").type("555-0100");
    cy.get("#email").type("taylor@example.com");
    cy.get("#message").type("I'd like to discuss a portfolio project.");
    cy.contains("button", "Send Message").click();

    cy.wait("@submitContact").its("request.body").should("deep.equal", {
      firstname: "Taylor",
      lastname: "Tester",
      phone: "555-0100",
      email: "taylor@example.com",
      message: "I'd like to discuss a portfolio project.",
    });
    cy.get('[role="status"]')
      .should("contain.text", "Your message has been sent");
    cy.screenshot("portfolio-contact-success");
  });

  it("shows featured services when the database has no service records", () => {
    cy.intercept("GET", "**/api/services", {
      statusCode: 200,
      body: [],
    }).as("getServices");

    cy.visit("/");
    cy.get('[role="dialog"]')
      .contains("button", "View as guest")
      .click();
    cy.get('nav[aria-label="Main navigation"]').contains("Services").click();

    cy.wait("@getServices");
    cy.contains("Simple Web Applications").should("be.visible");
    cy.contains("No services are saved in the database yet; showing the featured services.")
      .should("be.visible");
  });

  it("shows featured content without API error notices when APIs are unavailable", () => {
    cy.intercept("GET", "**/api/projects", { forceNetworkError: true })
      .as("getProjects");
    cy.intercept("GET", "**/api/qualifications", { forceNetworkError: true })
      .as("getQualifications");
    cy.intercept("GET", "**/api/services", { forceNetworkError: true })
      .as("getServices");

    cy.visit("/");
    cy.get('[role="dialog"]')
      .contains("button", "View as guest")
      .click();

    cy.get('nav[aria-label="Main navigation"]').contains("Education").click();
    cy.wait("@getQualifications");
    cy.contains("Centennial College").should("be.visible");
    cy.contains("Showing the featured qualifications instead").should("not.exist");

    cy.get('nav[aria-label="Main navigation"]').contains("Projects").click();
    cy.wait("@getProjects");
    cy.contains("A Weather App").should("be.visible");
    cy.contains("Showing the featured projects instead").should("not.exist");

    cy.get('nav[aria-label="Main navigation"]').contains("Services").click();
    cy.wait("@getServices");
    cy.contains("Simple Web Applications").should("be.visible");
    cy.contains("Showing the featured services instead").should("not.exist");
  });
});
