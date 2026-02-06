import { useEffect, useState } from "react";
import "../App.css"

function Filtering () {

    const[search, setSearch] = useState<string >("");

    const[hide, setHide] = useState<boolean>(false);

    const[debounce, setDebounce] = useState<string >("");

    
    const fruits: string[] = [
        "Apple",
        "Banana",
        "Orange",
        "Mango",
        "Grapes",
        "Pineapple",
        "Strawberry",
        "Watermelon",
        "Papaya",
        "Kiwi"
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounce(search);
        },500);
        return () => {
            clearTimeout(timer);
        };
    }, [search]);

    
    const filteredList = fruits.filter((fruit) => fruit.toLowerCase().trim().includes(debounce.toLowerCase().trim()));
    
    return (
        <div className="container">
            <div className="search">
                <input 
                type="text" 
                placeholder="Search fruits"
                value={search}
                onChange={(e) => 
                    setSearch(e.target.value)
                }
                onFocus={() => setHide(true)}
                onBlur={() => setHide(false) }
                />
            </div>
            <div className="fruitlist">
                {hide && (
                    <ul>
                        { (filteredList.length) >0 ? (filteredList?.map((fruit => <li key={fruit}>{fruit}</li>)))
                        : (<li>No results found</li>)
                } 
                </ul>
                )}
                
            </div>
        </div>
    );
;}
export default Filtering;


