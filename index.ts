import {createSignal} from "solid-js"

const [location, setLocation] = createSignal(window.location.pathname);