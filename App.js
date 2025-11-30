import React, { useState, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import SnackOrBoozeApi from "./Api";
import NavBar from "./NavBar";
import { Route, Switch, Link } from "react-router-dom";
import Menu from "./Menu";
import Item from "./Item";
import AddItemForm from "./AddItemForm";

/**
 * Main App component that manages application state and routing.
 * 
 * Loads snacks and drinks from the API and provides them to child components.
 * Handles all routing for the application including 404 errors.
 */
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [snacks, setSnacks] = useState([]);
  const [drinks, setDrinks] = useState([]);

  /**
   * Fetches both snacks and drinks from the API.
   * @param {boolean} setLoading - Whether to set loading state (default: true for initial load)
   */
  const loadItems = async (setLoading = false) => {
    if (setLoading) {
      setIsLoading(true);
    }
    try {
      const [snacksData, drinksData] = await Promise.all([
        SnackOrBoozeApi.getSnacks(),
        SnackOrBoozeApi.getDrinks()
      ]);
      setSnacks(snacksData);
      setDrinks(drinksData);
    } catch (err) {
      console.error("Error loading items:", err);
    } finally {
      if (setLoading) {
        setIsLoading(false);
      }
    }
  };

  /**
   * Fetches both snacks and drinks from the API on component mount.
   */
  useEffect(() => {
    loadItems(true);
  }, []);

  if (isLoading) {
    return <p>Loading &hellip;</p>;
  }

  return (
    <div className="App">
      <BrowserRouter>
        <NavBar />
        <main>
          <Switch>
            <Route exact path="/">
              <Home snacks={snacks} drinks={drinks} />
            </Route>
            <Route exact path="/snacks">
              <Menu 
                items={snacks} 
                title="Snacks" 
                basePath="/snacks"
                description="Browse our selection of delicious snacks."
              />
            </Route>
            <Route exact path="/drinks">
              <Menu 
                items={drinks} 
                title="Drinks" 
                basePath="/drinks"
                description="Browse our selection of refreshing drinks."
              />
            </Route>
            <Route path="/snacks/:id">
              <Item items={snacks} cantFind="/snacks" itemType="Snack" />
            </Route>
            <Route path="/drinks/:id">
              <Item items={drinks} cantFind="/drinks" itemType="Drink" />
            </Route>
            <Route exact path="/add">
              <AddItemForm onItemAdded={loadItems} />
            </Route>
            <Route>
              <section className="col-md-8">
                <div className="text-center mt-5">
                  <h2>404 - Page Not Found</h2>
                  <p className="mt-3">
                    Hmmm. I can't seem to find what you want.
                  </p>
                  <p>
                    <Link to="/">Return to Home</Link>
                  </p>
                </div>
              </section>
            </Route>
          </Switch>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
