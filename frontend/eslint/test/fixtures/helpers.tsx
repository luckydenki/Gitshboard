import type { ReactElement, ReactNode } from "react";
import { memo, forwardRef, lazy } from "react";

export interface ExternalProps {
    label: string;
}
export default function Card() {
    return <div />;
}
export const Loading = () => <span />;
export function formatCount(value: number) {
    return value.toLocaleString();
}
export function FakeComponent() {
    return 12;
}
export const numericValue = 3;
export const unknownValue: any = null;
export const typedComponent: (props: { label: string }) => ReactElement = Card;
export function QueryState({ loading, children }: { loading: boolean; children: ReactNode }) {
    if (loading) return <span />;
    return children;
}
export const MemoCard = memo(Card);
export const ForwardCard = forwardRef<HTMLDivElement>((_, ref) => <div ref={ref} />);
export const LazyCard = lazy(async () => ({ default: Card }));
export function ChildrenOnly({ children }: { children: ReactNode }): ReactNode {
    return children;
}
