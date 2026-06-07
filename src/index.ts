const { getResponse } = require("./agent");

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function chat()
{
  rl.question("You: ", async (answer: string) => {
    if (answer.toLowerCase() == "exit")
    {
      console.log("GoodBye!");
      rl.close();
      return;
    }
    const response = await getResponse(answer);
  console.log("AI:", response);
  chat();
});
}

chat();