import TopNav from "@/components/TopNav";
import { Sparkles } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function OnboardView() {
    return (
        <div className="flex-1 flex flex-col gap-4">
            <div className="flex-1 flex flex-col justify-between p-4 bg-[linear-gradient(to_bottom,rgb(0_0_0/0),rgb(0_0_0/0.5),rgb(0_0_0/0.75)),url('/img/onboard.webp')] bg-cover  rounded-3xl">
                <TopNav variant="surface" className="w-fit mx-auto pr-6 gap-2">
                    <div className="rounded-full bg-black p-2">
                        {<Sparkles size={16} className="text-white" />}
                    </div>
                    <p className="font-semibold">Jam Masjid 1.0</p>
                </TopNav>
                <div className="text-white text-center px-14">
                    <h3 className="text-2xl font-semibold mb-2">Selamat Datang di Jam Masjid 1.0</h3>
                    <p className="text-xs w-2/3 mx-auto">Kelola aktivitas masjid dengan lebih praktis dan efisien</p>
                </div>
                <p className="text-xs text-white text-center w-fit mx-auto">2026 - Tim Pengembang</p>
            </div>
            <div className="shrink-0 flex flex-col gap-2">
                <Button size='lg' className="w-full py-6">
                    <svg role="img" viewBox="0 0 24 24" ><title>Google</title><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg>
                    <span className="text-lg font-semibold">Daftar dengan Google</span>
                </Button>
                <div className="text-sm text-center">
                    Sudah punya akun?
                    <span className="text-primary"><a href=""> Masuk</a></span>
                </div>
            </div>
        </div >
    )
}