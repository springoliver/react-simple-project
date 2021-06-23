import { combineReducers } from "redux";

// local redux
import auth from "../reducer";

const Initreducer = () =>
    combineReducers({
        auth,
    });

export default Initreducer;