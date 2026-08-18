import { TerminalIcon } from "lucide-react";
import { cn } from "#/lib/utils";

function Terminal({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"overflow-hidden rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-sm",
				className,
			)}
			{...props}
		/>
	);
}

function TerminalHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"flex items-center border-b border-neutral-100 bg-neutral-50/70 px-4 py-2 text-xs text-neutral-400",
				className,
			)}
			{...props}
		/>
	);
}

function TerminalTitle({
	className,
	children,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div className={cn("flex items-center gap-2", className)} {...props}>
			<TerminalIcon aria-hidden="true" size={13} />
			{children}
		</div>
	);
}

function TerminalContent({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("paper-mono p-4 text-xs leading-relaxed", className)}
			{...props}
		/>
	);
}

export { Terminal, TerminalContent, TerminalHeader, TerminalTitle };
