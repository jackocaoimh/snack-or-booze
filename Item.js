import React from "react";
import { Redirect, useParams } from "react-router-dom";
import { Card, CardBody, CardTitle, CardText } from "reactstrap";

/**
 * Generic Item component that displays details for a single item (snack or drink).
 * 
 * @param {Array} items - Array of items to search through
 * @param {string} cantFind - Path to redirect to if item is not found
 * @param {string} itemType - Type of item for display purposes (e.g., "Snack" or "Drink")
 */
function Item({ items, cantFind, itemType = "Item" }) {
  const { id } = useParams();

  const item = items.find(item => item.id === id);
  
  if (!item) {
    return <Redirect to={cantFind} />;
  }

  return (
    <section>
      <Card>
        <CardBody>
          <CardTitle className="font-weight-bold text-center">
            {item.name}
          </CardTitle>
          <CardText className="font-italic">{item.description}</CardText>
          <p>
            <b>Recipe:</b> {item.recipe}
          </p>
          <p>
            <b>Serve:</b> {item.serve}
          </p>
        </CardBody>
      </Card>
    </section>
  );
}

export default Item;

