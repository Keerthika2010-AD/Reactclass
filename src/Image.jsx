import "./style.css"

const Image = () => {
  return (
    <div>
        <img className="img" src="https://static.vecteezy.com/system/resources/previews/034/358/252/non_2x/a-wooden-boardwalk-leads-to-a-lake-at-sunset-ai-generated-free-photo.jpg" alt=""/>
        <div className="content">
          <div className="text">
            <h1>Nature!!</h1>
            </div>
             <div className="button">
              <button className="btn"> Click to launch </button>
          </div>
   <div className="extra">
    <img className src="https://static.vecteezy.com/system/resources/previews/040/756/536/large_2x/ai-generated-vibrant-floral-macro-soft-light-captures-delicate-details-and-colors-in-closeup-bouquet-free-photo.jpg" alt="" />
   </div>
        </div>
    </div>
  )
}

export default Image