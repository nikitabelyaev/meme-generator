import { useRef } from "react";
import classes from "./ImageSelector.module.css";

const ImageSelector: React.FC<{ onSubmit: (url: string) => void }> = (
  props
) => {
  const urlInputRef = useRef<HTMLInputElement>(null);

  const onSubmitHandler = async (event: React.FormEvent) => {
    event.preventDefault();

    const source = urlInputRef.current?.value.trim();

    if (source && source.trim().length > 0 && source.startsWith("http") && (source.endsWith(".png") || source.endsWith(".jpeg")) ) {
      const res = await fetch(source);
      const imageBlob = await res.blob();
      const imageObjectURL = URL.createObjectURL(imageBlob);
      props.onSubmit(imageObjectURL);
    }
  };

  return (
    <form className={classes.form} onSubmit={onSubmitHandler}>
      <label htmlFor="imageUrl">Image URL (.png or .jpeg)</label>
      <br />
      <input
        ref={urlInputRef}
        id="imageUrl"
        type="text"
        placeholder="Please insert image URL to get started"
      ></input>
      <h6>Ex: https://api.slingacademy.com/public/sample-photos/3.jpeg</h6>
      <br />
      <button>Get Image</button>
    </form>
  );
};

export default ImageSelector;
