import app from "./server";

const port = parseInt(process.env.port || "3000");

app.listen(port, () => {
  console.log(`Express is running on port ${port}`);
});
