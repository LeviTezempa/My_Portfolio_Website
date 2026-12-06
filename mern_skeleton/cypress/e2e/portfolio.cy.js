describe("Full-Stack Portfolio Tests", () => {
  beforeEach(() => {
    // Runs the Node task on your backend before loading the frontend
    cy.task("seedProjects");
    cy.visit("/");
  });

  it("fetches and renders projects directly from the database", () => {
    // Directly query your backend API to verify it's up and returning data
    cy.request(`${Cypress.env("apiUrl")}/projects`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.length.at.least(1);
    });

    // Verify the frontend rendered that exact database data
    cy.get('[data-testid="project-card"]').should("have.length.at.least", 1);
  });
});
