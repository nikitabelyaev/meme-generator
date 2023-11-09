import classes from "./ImageControls.module.css";

import { HexColorPicker } from "react-colorful";
import html2canvas from "html2canvas";
import FileSaver from "file-saver";

interface ImageControlsProps {
  onTextChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    type: string
  ) => void;
  topText: string;
  bottomText: string;
  onColorChange: (color: string) => void;
  selectedColor: string;
}

const ImageControls: React.FC<ImageControlsProps> = ({
  onTextChange,
  topText,
  bottomText,
  onColorChange,
  selectedColor,
}) => {

  const saveHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    html2canvas(document.getElementById("memePreview")!, {
      allowTaint: true,
    }).then((canvas) => {
      canvas.toBlob(function (blob: any) {
        FileSaver.saveAs(blob, "my_image.jpg");
      });
    });
  };

  return (
    <div className={classes.controlsContainer}>
      <div className={classes.controls}>
        <input
          value={topText}
          id="top"
          onChange={(event) => onTextChange(event, "top")}
          placeholder="Top Text"
        ></input>

        <br />

        <input
          value={bottomText}
          id="bottom"
          onChange={(event) => onTextChange(event, "bottom")}
          placeholder="Bottom Text"
        ></input>
      </div>

      <div>
        <HexColorPicker color={selectedColor} onChange={onColorChange} />
      </div>

      <div>
        <button className={classes.saveButton} onClick={saveHandler}>Save the Meme</button>
      </div>
    </div>
  );
};

export default ImageControls;
