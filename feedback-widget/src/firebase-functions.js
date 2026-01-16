import {db} from "./firebase-config.js";
import {ref, push, set} from "firebase/database"

export function saveFeedback (text) {
    const feedbackRef = Ref (db, "feedback");
    const newFeedback = push(feedbackRef);
    return set (newFeedback, {
        text, 
        createdAt: Date.Now ()
    });
}