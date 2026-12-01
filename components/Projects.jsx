import Image from "next/image";
import ScatterPlot from "./ScatterPlot";

export default function Projects() {
  return (
    <section aria-labelledby="projects">
      <h2 id="projects">Selected work</h2>

      <section className="panel r coffee-studio">
        <div className="txt">
          <h3>Coffee Studio</h3>
          <div className="tag">
            Full-stack: HTML, CSS, JavaScript, Node.js, Express, MongoDB
          </div>
          <p>
            A coffee ordering website with sign-up and login, a menu, syrup
            customization, a cart, orders and a live KZT to USD conversion from
            an exchange-rate API. I designed it and built it.
          </p>
          <p>
            <a href="https://github.com/aaldabergenn/coffee-studio-fullstack">
              See the code
            </a>
          </p>
        </div>
        <div className="stack">
          <Image
            className="shot"
            src="/images/coffee-studio-menu.webp"
            alt="Coffee Studio coffee menu with four drink cards"
            width={1400}
            height={743}
            unoptimized
          />
          <div className="two">
            <Image
              className="shot"
              src="/images/coffee-studio-desserts.webp"
              alt="Coffee Studio desserts menu"
              width={900}
              height={445}
              unoptimized
            />
            <Image
              className="shot"
              src="/images/coffee-studio-order.webp"
              alt="Coffee Studio order summary in tenge and approximate US dollars"
              width={900}
              height={429}
              unoptimized
            />
          </div>
        </div>
      </section>

      <section className="panel warfarin">
        <div className="txt">
          <h3>Warfarin dosing with machine learning</h3>
          <div className="tag">
            Research manuscript with Bakhtiyar Abussagitov, in revision for a
            journal
          </div>
          <p>
            Does machine learning predict the stable warfarin dose better than
            linear regression? We compared 8 models and 4 ways of handling
            missing data on 6037 patients from 22 clinics. The best ensemble
            gained only 0.22 mg/week, and the gain vanished on clinics the model
            had never seen. The takeaway: check a model at the hospital where it
            will be used.
          </p>
          <p className="note">The paper and code are not public yet.</p>
        </div>
        <div
          className="mock"
          role="img"
          aria-label="Mean absolute error: linear regression 8.61, best ensemble 8.39 mg per week, bars start at zero"
        >
          <div className="bar">
            <b>Linear model</b>
            <i></i>8.61
          </div>
          <div className="bar w">
            <b>Best ensemble</b>
            <i></i>8.39
          </div>
          <div className="note">
            Mean absolute error in mg/week. Bars start at zero, so you can see
            how small the gap is.
          </div>
          <ScatterPlot compact />
        </div>
      </section>

      <section className="panel pong-project">
        <div className="txt">
          <h3>Teaching AI to play Pong</h3>
          <div className="tag">
            Python, PyTorch, Gymnasium; course project with Bakhtiyar
            Abussagitov
          </div>
          <p>
            A custom Pong environment where we trained two reinforcement
            learning agents, Double DQN and PPO, and compared them in training
            and in recorded games.
          </p>
          <p>
            <a href="https://github.com/aaldabergenn/pong-rl-dqn-vs-ppo">
              See the code
            </a>
          </p>
        </div>
        <Image
          className="shot gif"
          src="/images/pong-gameplay.gif"
          alt="Recorded Pong gameplay: Double DQN versus PPO"
          width={320}
          height={240}
          unoptimized
        />
      </section>

      <section className="panel offbeat">
        <div className="txt">
          <h3>OFFBEAT Coffee kiosk</h3>
          <div className="tag">UI/UX concept: Figma Make, HTML, CSS</div>
          <p>
            A self-service kiosk with a menu, cart, loyalty-card lookup and
            payment choice. It is a prototype and is not connected to real
            payments.
          </p>
          <p>
            <a href="https://github.com/aaldabergenn/offbeat-coffee-kiosk">
              See the code
            </a>
          </p>
        </div>
        <Image
          className="shot narrow"
          src="/images/offbeat-kiosk.webp"
          alt="OFFBEAT Coffee kiosk: menu screen and cart with checkout screen"
          width={1200}
          height={1225}
          unoptimized
        />
      </section>

      <section className="panel r dorama">
        <div className="txt">
          <h3>dorama.</h3>
          <div className="tag">UI/UX design in Figma, work in progress</div>
          <p>
            A drama streaming platform. The homepage has a weekly top five, a
            continue-watching row and fresh releases. The catalog is in
            progress, with a random drama button, sorting, filters and a
            pick-by-mood option. Next: drama details and an interactive
            prototype.
          </p>
          <p>
            <a href="https://github.com/aaldabergenn/dorama-uiux-design">
              See the screens
            </a>
          </p>
        </div>
        <div className="two">
          <Image
            className="shot"
            src="/images/dorama-home.webp"
            alt="dorama. homepage: top five dramas of the week, continue watching, latest updates"
            width={1144}
            height={1262}
            unoptimized
          />
          <Image
            className="shot"
            src="/images/dorama-catalog.webp"
            alt="dorama. catalog: random drama, sorting, filters, mood picker and a grid of drama posters"
            width={1158}
            height={1282}
            unoptimized
          />
        </div>
      </section>

      <p className="plain">
        Also: network intrusion detection on KDD Cup 1999 (
        <a href="https://github.com/aaldabergenn/network-intrusion-detection-ml">
          code
        </a>
        ) and a Star Wars species classifier (
        <a href="https://github.com/aaldabergenn/star-wars-species-classifier">
          code
        </a>
        ).
      </p>
    </section>
  );
}
