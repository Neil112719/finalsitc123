import "./styles/orderKioskInstructions.css";

function OrderKioskInstructions() {
  return (
    <main className="oki-page">
      <header className="oki-header">
        <h1>Final Project: Firebase Order Kiosk</h1>
        <p>
          <strong>Subject:</strong> Web Development
        </p>
        <p>
          <strong>Topic:</strong> HTML, CSS, JavaScript, Firebase Realtime
          Database, CRUD, UI Design, and Problem Solving
        </p>
        <p>
          <strong>Total Points:</strong> 100 points
        </p>
      </header>

      <section className="oki-card">
        <h2>Project Goal</h2>
        <p>
          Your task is to create a <strong>Firebase Order Kiosk system</strong>{" "}
          using <strong>plain HTML, CSS, JavaScript, and Firebase Realtime Database</strong>.
          The base system should allow customers to order products, receive a
          reference number, and allow the cashier to search and complete orders.
        </p>

        <p>
          However, this project is not only about copying the required features.
          You are expected to use your <strong>creativity</strong>,{" "}
          <strong>problem-solving skills</strong>, and{" "}
          <strong>design thinking</strong> to improve the system and make it
          more useful, unique, and presentable.
        </p>

        <div className="oki-note">
          You will also prepare a short project pitch where you explain what
          problem your system solves, what features you added, and why your
          version is better or more innovative.
        </div>
      </section>

      <section className="oki-card">
        <h2>Project Scenario</h2>
        <p>
          Imagine that a small food business, school canteen, coffee shop, or
          restaurant needs a simple ordering system. Customers should be able to
          choose products from a menu, submit their order, and receive a
          reference number. The cashier should be able to search that reference
          number, view the order, update it if needed, and mark it as completed.
        </p>

        <p>
          Your job is to build a working prototype of that system. You may design
          it for any business concept you want, such as:
        </p>

        <ul>
          <li>Fast food kiosk</li>
          <li>Milk tea shop</li>
          <li>Coffee shop</li>
          <li>School canteen</li>
          <li>Bakery ordering system</li>
          <li>Food truck system</li>
          <li>Online pre-order booth</li>
          <li>Any creative food or product ordering concept</li>
        </ul>
      </section>

      <section className="oki-card">
        <h2>Required Project Files</h2>

        <pre className="oki-file-tree">{`order-kiosk/
├── index.html
├── cashier.html
├── completed-orders.html
├── style.css
├── customer.js
├── cashier.js
├── completed-orders.js
└── firebase.js`}</pre>

        <div className="oki-note">
          You may use a different file organization, but your project must have
          separate pages or clearly separated sections for the customer page,
          cashier page, and completed orders page.
        </div>
      </section>

      <section className="oki-card">
        <h2>Minimum Required Pages</h2>

        <div className="oki-grid">
          <div className="oki-box">
            <h3>1. Customer Page</h3>
            <p>
              Allows customers to view products, add items to cart, submit an
              order, and receive a reference number.
            </p>
          </div>

          <div className="oki-box">
            <h3>2. Cashier Page</h3>
            <p>
              Allows the cashier to search an order using the reference number,
              update the order, and mark it as completed.
            </p>
          </div>

          <div className="oki-box">
            <h3>3. Completed Orders Page</h3>
            <p>
              Displays orders that have already been completed by the cashier.
            </p>
          </div>
        </div>
      </section>

      <section className="oki-card">
        <h2>Firebase Database Structure</h2>
        <p>
          Your Firebase Realtime Database may follow this structure. You are
          allowed to improve or extend this structure if your added features
          require more data.
        </p>

        <pre>
          <code>{`{
  "menu": {
    "productId1": {
      "name": "Burger Steak",
      "price": 99,
      "image": "https://example.com/burger-steak.jpg",
      "categories": ["Meals", "Beef"]
    },
    "productId2": {
      "name": "Iced Tea",
      "price": 45,
      "image": "https://example.com/iced-tea.jpg",
      "categories": ["Drinks", "Cold"]
    }
  },

  "orders": {
    "123456": {
      "referenceCode": "123456",
      "items": [
        {
          "id": "productId1",
          "name": "Burger Steak",
          "price": 99,
          "image": "https://example.com/burger-steak.jpg",
          "categories": ["Meals", "Beef"],
          "quantity": 2
        }
      ],
      "total": 198,
      "status": "pending",
      "createdAt": "2026-05-08T10:30:00.000Z"
    }
  }
}`}</code>
        </pre>
      </section>

      <section className="oki-card">
        <h2>Minimum Customer Page Requirements</h2>

        <ol>
          <li>
            Load products from Firebase under the <code>menu</code> node.
          </li>
          <li>Display products in a clean and readable layout.</li>
          <li>Allow the customer to add products to the cart.</li>
          <li>Show the selected items and total amount.</li>
          <li>Allow the customer to increase, decrease, or remove items.</li>
          <li>
            After submitting, generate a unique{" "}
            <strong>6-digit reference number</strong>.
          </li>
          <li>
            Save the order to Firebase under{" "}
            <code>orders/referenceNumber</code>.
          </li>
          <li>
            Show the reference number clearly after successful order submission.
          </li>
        </ol>
      </section>

      <section className="oki-card">
        <h2>Minimum Cashier Page Requirements</h2>

        <ol>
          <li>Allow the cashier to enter a 6-digit reference number.</li>
          <li>
            Search the matching order from Firebase under <code>orders</code>.
          </li>
          <li>Display the order items, quantities, subtotal, and total.</li>
          <li>Allow the cashier to increase or decrease item quantity.</li>
          <li>Allow the cashier to remove an item from the order.</li>
          <li>Allow the cashier to add another product to the order.</li>
          <li>Recalculate and update the total whenever the order changes.</li>
          <li>
            Allow the cashier to mark the order as <code>completed</code>.
          </li>
          <li>
            Save <code>completedAt</code> when the order is completed.
          </li>
        </ol>
      </section>

      <section className="oki-card">
        <h2>Minimum Menu Management Requirements</h2>

        <ol>
          <li>Display all menu products.</li>
          <li>
            Each product must show:
            <ul>
              <li>Product image</li>
              <li>Product name</li>
              <li>Price</li>
              <li>Category or categories</li>
            </ul>
          </li>
          <li>Allow adding a new product.</li>
          <li>Allow editing an existing product.</li>
          <li>Allow deleting an existing product.</li>
          <li>
            Product categories may support multiple values.
            Example: <code>Meals, Chicken, Best Seller</code>
          </li>
        </ol>
      </section>

      <section className="oki-card">
        <h2>Minimum Completed Orders Page Requirements</h2>

        <ol>
          <li>
            Load all orders from Firebase under <code>orders</code>.
          </li>
          <li>
            Filter and display only orders where <code>status</code> is{" "}
            <code>completed</code>.
          </li>
          <li>Display the latest completed orders first.</li>
          <li>
            Each completed order must show:
            <ul>
              <li>Reference number</li>
              <li>Completed date and time</li>
              <li>Ordered items</li>
              <li>Total amount</li>
            </ul>
          </li>
        </ol>
      </section>

      <section className="oki-card">
        <h2>Creativity and Innovation Requirement</h2>

        <p>
          After completing the minimum requirements, your group must add your own
          improvements. These improvements should show that you understand the
          problem and can design a better solution.
        </p>

        <p>
          Your added features should not be random. They should solve a real
          problem or improve the experience of the customer, cashier, or business
          owner.
        </p>

        <div className="oki-grid">
          <div className="oki-box">
            <h3>Customer Experience Ideas</h3>
            <ul>
              <li>Product search</li>
              <li>Product recommendations</li>
              <li>Best-seller section</li>
              <li>Receipt preview</li>
              <li>Order notes or special instructions</li>
              <li>Estimated waiting time</li>
            </ul>
          </div>

          <div className="oki-box">
            <h3>Cashier / Staff Ideas</h3>
            <ul>
              <li>Pending orders dashboard</li>
              <li>Order status tracking</li>
              <li>Cancel order feature</li>
              <li>Priority or queue numbers</li>
              <li>Daily sales summary</li>
              <li>Low-stock indicator</li>
            </ul>
          </div>

          <div className="oki-box">
            <h3>Business Owner Ideas</h3>
            <ul>
              <li>Sales report</li>
              <li>Popular product analytics</li>
              <li>Category performance</li>
              <li>Inventory tracking</li>
              <li>Discounts or promo codes</li>
              <li>Simple dashboard charts</li>
            </ul>
          </div>
        </div>

        <div className="oki-note">
          You are encouraged to add features beyond this list. The more your
          features show thoughtful problem solving, the better.
        </div>
      </section>

      <section className="oki-card">
        <h2>Problem-Solving Expectations</h2>

        <p>
          Your project will be evaluated not only by whether it works, but also
          by how well you solved common application problems.
        </p>

        <ol>
          <li>How do you prevent empty or invalid orders?</li>
          <li>How do you make sure the reference number is unique?</li>
          <li>How do you make the cashier workflow fast and easy?</li>
          <li>How do you handle deleted or unavailable products?</li>
          <li>How do you keep the total amount accurate?</li>
          <li>How do you make the interface understandable for users?</li>
          <li>How do your added features improve the system?</li>
        </ol>
      </section>

      <section className="oki-card">
        <h2>Required JavaScript Features</h2>

        <ol>
          <li>Connect the application to Firebase Realtime Database.</li>
          <li>Read menu products from Firebase.</li>
          <li>Create new orders in Firebase.</li>
          <li>Read orders by reference number.</li>
          <li>Update order items and totals.</li>
          <li>Update order status to completed.</li>
          <li>Create new menu products.</li>
          <li>Edit existing menu products.</li>
          <li>Delete menu products.</li>
          <li>Validate required fields before saving data.</li>
          <li>Use functions to organize the code.</li>
          <li>
            Use your own logic to implement at least one creative or innovative
            feature.
          </li>
        </ol>
      </section>

      <section className="oki-card">
        <h2>Required Product Fields</h2>

        <ul>
          <li>
            <strong>Name</strong>
          </li>
          <li>
            <strong>Price</strong>
          </li>
          <li>
            <strong>Image URL</strong>
          </li>
          <li>
            <strong>Category or Categories</strong>
          </li>
        </ul>
      </section>

      <section className="oki-card">
        <h2>Required Order Fields</h2>

        <ul>
          <li>
            <strong>Reference Code</strong>
          </li>
          <li>
            <strong>Items</strong>
          </li>
          <li>
            <strong>Total</strong>
          </li>
          <li>
            <strong>Status</strong>
          </li>
          <li>
            <strong>Created At</strong>
          </li>
          <li>
            <strong>Completed At</strong> when completed
          </li>
        </ul>
      </section>

      <section className="oki-card">
        <h2>Innovation Feature Requirement</h2>

        <p>
          Each group must add at least <strong>two original improvements</strong>{" "}
          beyond the basic requirements.
        </p>

        <p>
          At least one improvement must involve <strong>JavaScript logic</strong>{" "}
          or <strong>Firebase data handling</strong>. A design-only improvement
          is welcome, but it cannot be the only innovation.
        </p>

        <h3>Examples of acceptable innovation features:</h3>
        <ul>
          <li>Queue number screen for customers</li>
          <li>Pending, preparing, ready, and completed order statuses</li>
          <li>Sales summary for completed orders</li>
          <li>Discount code system</li>
          <li>Product availability toggle</li>
          <li>Popular items based on order count</li>
          <li>Order cancellation with reason</li>
          <li>Daily income tracker</li>
          <li>Receipt printing layout</li>
          <li>Product search and sorting</li>
        </ul>
      </section>

      <section className="oki-card">
        <h2>Project Pitch Requirement</h2>

        <p>
          Each group must prepare a short presentation or pitch after completing
          the project. The pitch should explain both the technical side and the
          creative value of your system.
        </p>

        <ol>
          <li>
            <strong>Business Concept:</strong> What type of business is your
            kiosk designed for?
          </li>
          <li>
            <strong>Problem:</strong> What problem does your system solve?
          </li>
          <li>
            <strong>Core Features:</strong> What are the required features that
            you successfully implemented?
          </li>
          <li>
            <strong>Innovations:</strong> What extra features did you add?
          </li>
          <li>
            <strong>Technical Explanation:</strong> How did you use Firebase and
            JavaScript to make the system work?
          </li>
          <li>
            <strong>Challenges:</strong> What problems did your group encounter
            and how did you solve them?
          </li>
          <li>
            <strong>Future Improvements:</strong> What features would you add if
            given more time?
          </li>
        </ol>

        <div className="oki-note">
          During the pitch, be ready to demonstrate your system live and explain
          the logic behind your most important features.
        </div>
      </section>

      <section className="oki-card">
        <h2>Sample Output Preview</h2>

        <div className="oki-sample-layout">
          <div>
            <p>
              Your final design does not need to look exactly like this. You are
              encouraged to design your own interface as long as the system is
              usable, organized, and functional.
            </p>

            <p>
              Your design should match your chosen business concept. For example,
              a coffee shop kiosk should not necessarily look the same as a fast
              food kiosk.
            </p>
          </div>

          <div className="oki-mockup">
            <div className="oki-kiosk-preview">
              <div className="oki-preview-top">Order Kiosk</div>

              <div className="oki-preview-body">
                <div className="oki-preview-sidebar">
                  <strong>Categories</strong>
                  <div className="oki-preview-category">All</div>
                  <div className="oki-preview-category">Meals</div>
                  <div className="oki-preview-category">Drinks</div>
                </div>

                <div className="oki-preview-products">
                  <strong>Product List</strong>

                  <div className="oki-preview-grid">
                    <div className="oki-preview-product">
                      <div className="oki-preview-img"></div>
                      <strong>Burger</strong>
                      <p>₱99</p>
                      <div className="oki-preview-button">Add</div>
                    </div>

                    <div className="oki-preview-product">
                      <div className="oki-preview-img"></div>
                      <strong>Iced Tea</strong>
                      <p>₱45</p>
                      <div className="oki-preview-button">Add</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="oki-preview-bottom">
                <div className="oki-preview-cart">Cart</div>
                <div className="oki-preview-total">Total: ₱144</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="oki-card">
        <h2>Important Reminders</h2>

        <div className="oki-note">
          You must create your own Firebase project and connect it to your
          application. Do not use another group's Firebase configuration.
        </div>

        <div className="oki-note">
          The application must be written using plain{" "}
          <strong>HTML, CSS, and JavaScript</strong>
        </div>

        <div className="oki-note">
          Your design should be original. You may use online resources for
          learning, but you must understand and be able to explain your code.
        </div>

        <div className="oki-note">
          Make sure your app works using a local server such as Live Server in
          Visual Studio Code.
        </div>
      </section>

      <section className="oki-card">
        <h2>Updated Grading Criteria</h2>

        <div className="oki-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Points</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  Core functionality: customer ordering, cart, reference number,
                  cashier search, order completion
                </td>
                <td className="oki-points">25 pts</td>
              </tr>

              <tr>
                <td>
                  Firebase integration: proper reading, creating, updating, and
                  deleting of data
                </td>
                <td className="oki-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Problem solving: validation, total recalculation, unique
                  reference number, and handling possible user errors
                </td>
                <td className="oki-points">15 pts</td>
              </tr>

              <tr>
                <td>
                  Creativity and innovation: useful added features beyond the
                  minimum requirements
                </td>
                <td className="oki-points">20 pts</td>
              </tr>

              <tr>
                <td>
                  User interface and user experience: layout, readability,
                  responsiveness, and ease of use
                </td>
                <td className="oki-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Code organization: readable JavaScript, reusable functions, and
                  clean file structure
                </td>
                <td className="oki-points">10 pts</td>
              </tr>

              <tr>
                <td>
                  Project pitch: explanation of concept, innovations, challenges,
                  and live demonstration
                </td>
                <td className="oki-points">5 pts</td>
              </tr>

              <tr>
                <th>Total</th>
                <th className="oki-points">100 pts</th>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default OrderKioskInstructions;