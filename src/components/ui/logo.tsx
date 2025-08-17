export default function Logo() {
  return (
    <h1 className="flex items-center justify-center gap-1">
      <svg
        className="size-5 "
        viewBox="0 0 27 31"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M26.4074 14.9529V14.9979L21.9143 19.451H17.4228V26.5459L12.9754 31H12.9305V14.9529H26.4074Z"
          className="fill-indigo-500 shadow shadow-indigo-400"
        />
        <path
          d="M10.6237 19.451V14.9529H4.18876L0 19.451H10.6237Z"
          className="fill-indigo-500 shadow shadow-indigo-400"
        />
        <path
          d="M18.1513 12.6431V8.1451H10.604L6.3742 12.6431H18.1513Z"
          className="fill-indigo-500 shadow shadow-indigo-400"
        />
        <path
          d="M18.1513 0L12.6877 5.83529H18.1513V0Z"
          className="fill-indigo-500 shadow shadow-indigo-400"
        />
      </svg>
      <span className="font-bold text-indigo-600 uppercase text-xs tracking-wider">
        Stacker
      </span>
    </h1>
  );
}
