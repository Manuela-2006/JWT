import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TOKEN_NAME, verifyAuthToken } from "@/lib/auth";

const htmlTags = [
  "<html>",
  "<head>",
  "<body>",
  "<header>",
  "<nav>",
  "<main>",
  "<section>",
  "<article>",
  "<aside>",
  "<footer>",
  "<h1>",
  "<p>",
  "<a>",
  "<img>",
  "<form>",
];

const courseFunctions = [
  "useState",
  "useEffect",
  "fetch",
  "map",
  "filter",
  "reduce",
  "find",
  "some",
  "async/await",
  "JSON.parse / JSON.stringify",
];

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_NAME)?.value;
  const user = token ? verifyAuthToken(token) : null;

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <Card className="border border-border/60 bg-card/95">
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <CardTitle className="text-2xl">Panel privado</CardTitle>
              <CardDescription>
                Bienvenido, {user.name}. Esta vista solo es accesible con JWT valido.
              </CardDescription>
            </div>
            <LogoutButton />
          </CardHeader>
          <CardContent className="grid gap-2 text-sm text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">Email:</span> {user.email}
            </p>
            <p>
              <span className="font-medium text-foreground">Rol:</span> {user.role}
            </p>
            <p>
              El token dura 30 minutos. Cerrar sesion elimina el token del cliente.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border border-border/60 bg-card/95">
            <CardHeader>
              <CardTitle>15 etiquetas HTML mas usadas</CardTitle>
              <CardDescription>Referencia rapida para maquetacion.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {htmlTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border px-3 py-1 text-xs font-medium"
                  style={{
                    borderColor: "#F0386B55",
                    backgroundColor: "#F0386B22",
                    color: "#F0386B",
                  }}
                >
                  {tag}
                </span>
              ))}
            </CardContent>
          </Card>

          <Card className="border border-border/60 bg-card/95">
            <CardHeader>
              <CardTitle>Funciones principales usadas</CardTitle>
              <CardDescription>
                Seleccion de utilidades vistas durante el curso.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="grid list-disc gap-2 pl-4 text-sm text-foreground">
                {courseFunctions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
