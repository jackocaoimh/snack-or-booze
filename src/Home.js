import React from "react";
import { Card, CardBody, CardTitle } from "reactstrap";

/**
 * Home component that displays a welcome message and counts of snacks and drinks.
 * 
 * @param {Array} snacks - Array of snack items
 * @param {Array} drinks - Array of drink items
 */
function Home({ snacks = [], drinks = [] }) {
  const snackCount = snacks.length;
  const drinkCount = drinks.length;

  return (
    <section className="col-md-8">
      <Card>
        <CardBody className="text-center">
          <CardTitle>
            <h3 className="font-weight-bold">
              Welcome to Silicon Valley's premier dive cafe!
            </h3>
          </CardTitle>
          <p className="mt-3">
            We currently offer <strong>{snackCount}</strong> {snackCount === 1 ? 'snack' : 'snacks'} and{" "}
            <strong>{drinkCount}</strong> {drinkCount === 1 ? 'drink' : 'drinks'}.
          </p>
        </CardBody>
      </Card>
    </section>
  );
}

export default Home;
