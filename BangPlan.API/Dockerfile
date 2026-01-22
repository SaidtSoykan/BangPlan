# Development için SDK imajını kullanıyoruz
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS dev
WORKDIR /src

# Proje dosyasını kopyala ve restore et
COPY ["BangPlan.API.csproj", "./"]
RUN dotnet restore "BangPlan.API.csproj"

# Geri kalan dosyaları kopyala
COPY . .

# Hot Reload için 'dotnet watch' kullanıyoruz
ENTRYPOINT ["dotnet", "watch", "run", "--urls", "http://0.0.0.0:8080"]