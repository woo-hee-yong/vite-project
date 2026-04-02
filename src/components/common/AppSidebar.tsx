import { CLASS_CATEGORY } from "@/constants/categor.constant"
import { ChevronDown } from "lucide-react"
import { Button } from "../ui/button"

interface Props {
    category:  string | null;
    setCategory?: (value: string) => void;
}

function AppSidebar({category, setCategory }: Props) {

    return <aside className="min-w-60 w-60 flex flex-col gap-6">
            <div className="flex items-center gap-2">
                {/* shadcn ui의 typography h4 컴포넌트 그대로 사용 */}
                <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">카테고리</h4>
                <ChevronDown className="mt-1" />
            </div>
            <div className="w-full flex flex-col gap-2">
                {CLASS_CATEGORY.map((menu) => {
                return <Button key={menu.id} variant={"ghost"} className={`justify-start text-muted-foreground hover:text-white hover:pl-6 transition-all duration-500  ${category === menu.category && "text-foreground !pl-6 bg-accent/50"}`}
                    onClick={()=>setCategory?.(menu.category)}>
                    {menu.icon}
                    {menu.label}
                </Button>
                })}
            </div>
        </aside>
}

export {AppSidebar}
