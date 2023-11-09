import React, { useState } from "react";
import classes from "./ImageDisplay.module.css";
import ReactPanZoom from "react-image-pan-zoom-rotate";
import ImageControls from "./ImageControls";


const ImageDisplay : React.FC<{selectedUrl: string}> = (props) =>{
  const [topText, setTopText] = useState<string>("");
  const [bottomText, setBottomText] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("#000");

  //https://api.slingacademy.com/public/sample-photos/3.jpeg

  const textHandler = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
    event.preventDefault();

    if (type === "top") {
      setTopText(event.target.value);
    } else {
      setBottomText(event.target.value);
    }
  };

  const textColor = { color: selectedColor };
  const url = props.selectedUrl;

  return (
    <>
      <div className={classes.memeContainer}>
        {url && (
          <>
            <div className={classes.memePreview} id="memePreview">
              <div id="container">
                <div className={classes.topText}>
                  <h1 style={textColor}>{topText}</h1>
                </div>

                <ReactPanZoom image={url} alt="your meme preview" />

                <div className={classes.bottomText}>
                  <h1 style={textColor}>{bottomText}</h1>
                </div>
              </div>
            </div>

            <ImageControls onTextChange={textHandler} onColorChange={setSelectedColor} selectedColor={selectedColor} topText={topText} bottomText={bottomText}/>
          </>
        )}
        {!url && <h2>Please provide url for your base image</h2>}
      </div>
    </>
  );
}

export default ImageDisplay;
