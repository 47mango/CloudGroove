type Props = {
    temp: string;
    condition: string;
    emoji: string;
    message: string;
  };
  
  export default function CurrentWeatherCard({ temp, condition, emoji, message }: Props) {
    return (
      <div className="flex flex-col justify-between rounded-3xl bg-sky-500 px-6 py-6 text-white shadow-md md:px-7 md:py-7">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-sky-100/90">현재 날씨</p>
            <p className="mt-1 text-4xl font-semibold leading-none md:text-5xl">
              {temp}
            </p>
            <p className="mt-2 text-base font-medium">{condition}</p>
          </div>
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-400/70 text-2xl shadow-inner md:h-16 md:w-16">
            {emoji}
          </div>
        </div>
  
        <p className="mt-4 rounded-2xl bg-sky-400/50 px-4 py-3 text-xs leading-relaxed text-sky-50">
          {message}
        </p>
      </div>
    );
  }
  