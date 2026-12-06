const Button = ({ imageUrl, buttonName, clickHandler }) => {
  return (
    <button
      onClick={clickHandler}
      title={buttonName}>
      <img
        className=" size-16 rounded-full "
        src={imageUrl} alt={buttonName} />
    </button>
  )
}

export default Button