import React from "react";
import { Link } from "react-router-dom";
import "./FoodMenu.css";
import {
  Card,
  CardBody,
  CardTitle,
  CardText,
  ListGroup,
  ListGroupItem
} from "reactstrap";

/**
 * Generic Menu component that displays a list of items (snacks or drinks).
 * 
 * @param {Array} items - Array of items to display
 * @param {string} title - Title to display on the menu card
 * @param {string} basePath - Base path for item links (e.g., "/snacks" or "/drinks")
 * @param {string} description - Optional description text for the menu
 */
function Menu({ items, title, basePath, description }) {
  return (
    <section className="col-md-4">
      <Card>
        <CardBody>
          <CardTitle className="font-weight-bold text-center">
            {title}
          </CardTitle>
          <CardText>
            {description || `Browse our selection of ${title.toLowerCase()}.`}
          </CardText>
          <ListGroup>
            {items.map(item => (
              <Link to={`${basePath}/${item.id}`} key={item.id}>
                <ListGroupItem>{item.name}</ListGroupItem>
              </Link>
            ))}
          </ListGroup>
        </CardBody>
      </Card>
    </section>
  );
}

export default Menu;

