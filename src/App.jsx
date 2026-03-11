import { useState } from "react";
import ShowDetails from "./shows/ShowDetails";
import ShowSelection from "./shows/ShowSelection";
import { tvShows } from "./shows/data";

/**
 * React TV is an web streaming platform that allows users to browse
 * through the episodes of a variety of different shows.
 */
export default function App() {
  const [selectedShow, setSelectedShow] = useState();
  const [shows] = useState(tvShows);
  return (
    <>
      <header>
        <p>React TV</p>
        <ShowSelection
          setSelectedShow={setSelectedShow}
          selectedShow={selectedShow}
          shows={shows}
        />
      </header>
      <main>
        <ShowDetails show={selectedShow} key={selectedShow?.name} />
      </main>
    </>
  );
}
