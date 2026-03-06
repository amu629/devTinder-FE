import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/feedSlice";
import { removeRequest } from "../utils/requestSlice";

const UserCard = ({userData, showButtons}) => {

    console.log(userData);

    const {_id, firstName, lastName, emailId, age, gender, photoUrl} = userData;
    const dispatch = useDispatch();

    const handleSendRequest = async (status, id) => {
        try {
            await axios.post(`${BASE_URL}/request/send/${status}/${id}`, {}, {
                withCredentials: true
            })
            dispatch(removeFeed(id));
            
            
        } catch (err) {
            console.log(err);
        }
    }

    const handleReviewRequest = async (status, id) => {
        try {
            await axios.post(`${BASE_URL}/request/review/${status}/${id}`, {}, {
                withCredentials: true
            })
            dispatch(removeRequest(id));
        } catch (err) {
            console.log(err);
        }
    }
    
  if(!userData || userData.length === 0) {
    return (
      <div className="flex justify-center">
        <p>Nothing on the feed</p>
      </div>
    )
  }

  return (
      <div className="card bg-base-300 w-96 shadow-sm mx-20">
        <figure>
          <img
            src={photoUrl}
            alt="Photo"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{firstName + " " + lastName}</h2>
          <h4 className="text-start">{emailId}</h4>
          <h4 className="text-start">{age}</h4>
          <h4 className="text-start">{gender}</h4>
          {
            showButtons === "feed" && 
            <div className="card-actions justify-center">
              <button className="btn btn-primary" onClick={() => handleSendRequest("interested", _id)}>Interested</button>
              <button className="btn btn-secondary" onClick={() => handleSendRequest("ignored", _id)}>Ignore</button>
            </div>
          }

          {
            showButtons === "request" && 
            <div className="card-actions justify-center">
              <button className="btn btn-primary" onClick={() => handleReviewRequest("accept", _id)}>Accept</button>
              <button className="btn btn-secondary" onClick={() => handleReviewRequest("reject", _id)}>Reject</button>
            </div>
          }
        </div>
      </div>
  );
};

export default UserCard;
