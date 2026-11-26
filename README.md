# Race to Sustainability 🏎️🌱

A small racing game made in one day by Kacper and me, a software developer, on career day in the French-speaking part of Switzerland.

Drive your car down the road, pick up sustainable energy sources to get more time, and steer clear of fossil fuels, which cost you time.

## The story behind it

On career day in Switzerland, kids spend a day at work with an adult to find out what their job is really like. In November 2023, Kacper chose to spend that day with me in the French-speaking part of Switzerland, so we tried to fit two big topics into one day: **sustainability** and **coding**.

We started at my house, talking about sustainability and resources. Where does our energy come from? Why are coal, oil and petrol a problem for the climate? What are the alternatives, like wind power, batteries and electric charging stations?

Then we packed up our laptops and moved to a coffee shop, to experience a day in the life of a remote worker. That's where we wrote the code and turned what we'd learned into a game. The idea was simple: good choices for the planet help you keep playing, and bad ones make you run out of time faster.

By the end of the day we had built a game you could actually play, and Kacper could show it to friends and family.

Thank you, Kacper, for choosing to spend the day with me. It was a lot of fun! 💚

## How to play

- Click the start screen to begin.
- Use the **arrow keys** to drive.
- Hit a sustainable energy source to get **+5 seconds**: 🔋 battery, 🌬️ windmill, ⚡ charging station.
- Hit a fossil fuel and you **lose 10 seconds**: 🛢️ oil, ⛽ petrol, ⛏️ coal.
- The game ends when the time runs out. Try to beat your best score!

## Run it yourself

You need [Node.js](https://nodejs.org/) installed.

```bash
npm install
npm run dev
```

Then open the link shown in the terminal. `npm run build` makes a static version in `dist/` that you can put on any web host.

## How it's built

The first version was plain HTML, CSS and JavaScript, written together on career day. Later it was converted to **React** with **Vite**.

- `src/game/engine.js`: the game rules (driving, spawning items, collisions, the timer)
- `src/game/constants.js`: numbers you can change, like speed, time bonuses and which images are used
- `src/hooks/`: the animation loop and arrow-key handling
- `src/components/`: the road, the score and time display, and the start screen
- `public/assets/`: the images

Want to experiment? Try changing `GOOD_BONUS`, `BAD_PENALTY` or `SPEED` in `src/game/constants.js` and see how it changes the game.

## License

MIT, see [LICENSE](LICENSE).
