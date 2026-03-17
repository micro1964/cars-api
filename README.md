<h1>Car API</h1>
<h2>Usage: </h2>
<p>switch to each branch i.e stage### to view developemnt done at each stage</p>
<h2>Stage 1</h2>
<ul>
<li>Create project folder</li>
<li>Initialise Node Project: npm init -y</li>
<li>Install all project packages:</li>
</ul>
<p>npm install express mongoose dotenv jsonwebtoken bcryptjs joi express-rate-limit winston swagger-ui-express swagger-jsdoc express-session cors helmet</p>
<h2>Stage 2-3</h2>
<ul>
<li>Set project to use ESM:</li>
</ul>
<li>In package.json, update "type" from "commonjs" to "module"</li>
<li>In package.json, Update "scripts" for test, dev and build start up mode</li>
<li>Created folder structure</li>
</ul>
<h2>Stage 4</h2>
<ul><li>Created app.js</li></ul>
<h2>Stage 5</h2>
<ul><li>Created server.js</li></ul>
<h2>Stage 6</h2>
<ul><li>Created config/db.js & added .env</li></ul>
<h2>Stage 7</h2>
<ul>
<li>Created config/logger.js & logs/app.log</li>
</ul>
<h2>Stage 8</h2>
<ul>
<li>Created middleware/requestLogger.js</li>
</ul>
<h2>Stage 9</h2>
<ul><li>Created middleware/rateLimiter.js</li></ul>
<h2>Stage 10</h2>
<ul><li>Created middleware/errorHandler.js</li></ul>
<h2>Stage 11</h2>
<ul><li>Created models/User.js</li></ul>
<h2>Stage 12</h2>
<ul><li>Created models/Car.js</li></ul>
<h2>Stage 13</h2>
<ul><li>Created services/userService.js</li></ul>
<h2>Stage 14</h2>
<ul><li>Created services/carService.js</li></ul>
<h2>Stage 15</h2>
<ul><li>Created controllers/authController.js</li></ul>
<h2>Stage 16</h2>
<ul><li>Created controllers/carController.js</li></ul>
<h2>Stage 17</h2>
<ul><li>Created middleware/authMiddleware.js</li></ul>
<h2>Stage 18</h2>
<ul><li>Created middleware/validate.js</li></ul>
<h2>Stage 19</h2>
<ul><li>Created routes/authRoutes.js</li></ul>
<h2>Stage 20</h2>
<ul><li>Created routes/carRoutes.js</li></ul>
<h2>Stage 21</h2>
<ul><li>Created config/swagger.js</li></ul>
<h2>Stage 22</h2>
<ul><li>Created tests/auth.test.js</li></ul>
<h2>Final APIs</h2>
<ul>
<li>POST /api/auth/register</li>
<li>POST /api/auth/login</li>
<li>GET /api/cars</li>
<li>POST /api/cars</li>
</ul>
<h2>Stage 0: Running Tests</h2>
<ul>
<li>Ensure package.json is set to handle ESM</li>
<li>Ensure both app.js & server.js are reading .env</li>
<li>Register & login as user to get JWT token</li>
<li>Use JWT token for all post requests</li>
<li>Kick off tests: "npm test"</li>
</ul>
<h2>Prepare for Vercel Migration</h2>
<ul>
<li>Merge stage0 into main</li>
<li>Push the commited to GitHub</li>
<li>Connect Vercel Project to the GitHub Repository</li>
</ul>
