import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import {
  Card,
  CardBody,
  CardTitle,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert
} from "reactstrap";
import SnackOrBoozeApi from "./Api";

/**
 * Form component for adding new snacks or drinks to the menu.
 * 
 * Handles form submission, validation, and redirects to the appropriate
 * menu page after successful item creation.
 * 
 * @param {Function} onItemAdded - Callback function to reload items after successful addition
 */
function AddItemForm({ onItemAdded }) {
  const history = useHistory();
  const [formData, setFormData] = useState({
    type: "snacks",
    name: "",
    description: "",
    recipe: "",
    serve: ""
  });
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handles input changes and updates form state.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(data => ({
      ...data,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError(null);
  };

  /**
   * Handles form submission.
   * Validates form data and calls API to add the new item.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    // Validate required fields
    if (!formData.name.trim() || !formData.description.trim() || 
        !formData.recipe.trim() || !formData.serve.trim()) {
      setError("All fields are required.");
      setIsSubmitting(false);
      return;
    }

    try {
      await SnackOrBoozeApi.addItem(formData.type, {
        name: formData.name.trim(),
        description: formData.description.trim(),
        recipe: formData.recipe.trim(),
        serve: formData.serve.trim()
      });

      // Reload items if callback provided
      if (onItemAdded) {
        await onItemAdded();
      }

      // Redirect to the appropriate menu page
      const redirectPath = formData.type === "snacks" ? "/snacks" : "/drinks";
      history.push(redirectPath);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add item. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <section className="col-md-8">
      <Card>
        <CardBody>
          <CardTitle className="font-weight-bold text-center">
            Add New Item
          </CardTitle>
          <Form onSubmit={handleSubmit}>
            {error && (
              <Alert color="danger" className="mt-3">
                {error}
              </Alert>
            )}

            <FormGroup>
              <Label for="type">Item Type</Label>
              <Input
                type="select"
                name="type"
                id="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="snacks">Snack</option>
                <option value="drinks">Drink</option>
              </Input>
            </FormGroup>

            <FormGroup>
              <Label for="name">Name</Label>
              <Input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter item name"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="description">Description</Label>
              <Input
                type="textarea"
                name="description"
                id="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter item description"
                rows="3"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="recipe">Recipe</Label>
              <Input
                type="textarea"
                name="recipe"
                id="recipe"
                value={formData.recipe}
                onChange={handleChange}
                placeholder="Enter recipe instructions"
                rows="3"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label for="serve">Serve Instructions</Label>
              <Input
                type="textarea"
                name="serve"
                id="serve"
                value={formData.serve}
                onChange={handleChange}
                placeholder="Enter serving instructions"
                rows="2"
                required
              />
            </FormGroup>

            <Button
              type="submit"
              color="primary"
              disabled={isSubmitting}
              className="mt-3"
            >
              {isSubmitting ? "Adding..." : "Add Item"}
            </Button>
          </Form>
        </CardBody>
      </Card>
    </section>
  );
}

export default AddItemForm;

