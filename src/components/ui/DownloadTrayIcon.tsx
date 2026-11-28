import { cn } from "@/lib/cn";

interface DownloadTrayIconProps {
  size?: number;
  className?: string;
}

/**
 * Download tray icon extracted from the Figma "Get the App" / "Download App" buttons.
 */
export function DownloadTrayIcon({
  size = 18,
  className,
}: DownloadTrayIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="16 11 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M18.2498 23.75C18.2498 24.4475 18.2498 24.7962 18.3264 25.0824C18.5345 25.8588 19.141 26.4653 19.9174 26.6734C20.2035 26.75 20.5523 26.75 21.2498 26.75H28.7498C29.4473 26.75 29.796 26.75 30.0821 26.6734C30.8585 26.4653 31.4651 25.8588 31.6731 25.0824C31.7498 24.7962 31.7498 24.4475 31.7498 23.75"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.3748 19.625C28.3748 19.625 25.8892 23 24.9998 23C24.1104 23 21.6248 19.625 21.6248 19.625M24.9998 22.25V13.25"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
