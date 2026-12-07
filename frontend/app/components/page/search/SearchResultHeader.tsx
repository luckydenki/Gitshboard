type SearchResultHeaderProps = { total_count: number };

export default function SearchResultHeader({ total_count }: SearchResultHeaderProps) {
    return (
        <header>
            <h3 className="text-lg font-semibold">검색 결과 : {total_count}건</h3>
        </header>
    );
}
