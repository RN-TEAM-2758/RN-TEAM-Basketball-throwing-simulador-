-- Serviços
local Players = game:GetService("Players")
local LocalPlayer = Players.LocalPlayer
local UserInputService = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")

-- Criar ScreenGui
local ScreenGui = Instance.new("ScreenGui")
ScreenGui.Parent = LocalPlayer:WaitForChild("PlayerGui")
ScreenGui.ResetOnSpawn = false

-- Variáveis para controle de arraste
local dragging
local dragInput
local dragStart
local startPos

-- Janela principal
local Frame = Instance.new("Frame")
Frame.Size = UDim2.new(0, 250, 0, 220)
Frame.Position = UDim2.new(0.35, 0, 0.3, 0)
Frame.BackgroundColor3 = Color3.fromRGB(20, 20, 20)
Frame.BorderSizePixel = 0
Frame.Parent = ScreenGui
Instance.new("UICorner", Frame).CornerRadius = UDim.new(0, 8)

-- Barra de título (para arrastar)
local TitleBar = Instance.new("Frame")
TitleBar.Size = UDim2.new(1, 0, 0, 30)
TitleBar.BackgroundColor3 = Color3.fromRGB(30, 30, 30)
TitleBar.BorderSizePixel = 0
TitleBar.Parent = Frame
Instance.new("UICorner", TitleBar).CornerRadius = UDim.new(0, 8)

-- Título centralizado
local Titulo = Instance.new("TextLabel")
Titulo.Size = UDim2.new(0.8, 0, 1, 0)
Titulo.Position = UDim2.new(0.1, 0, 0, 0)
Titulo.BackgroundTransparency = 1
Titulo.Text = "RN TEAM"
Titulo.TextColor3 = Color3.fromRGB(255, 255, 255)
Titulo.Font = Enum.Font.SourceSansBold
Titulo.TextSize = 16
Titulo.TextXAlignment = Enum.TextXAlignment.Center
Titulo.Parent = TitleBar

-- Botão de minimizar
local MinimizeButton = Instance.new("TextButton")
MinimizeButton.Size = UDim2.new(0, 30, 0, 30)
MinimizeButton.Position = UDim2.new(1, -30, 0, 0)
MinimizeButton.BackgroundTransparency = 1
MinimizeButton.Text = "-"
MinimizeButton.TextColor3 = Color3.fromRGB(255, 255, 255)
MinimizeButton.Font = Enum.Font.SourceSansBold
MinimizeButton.TextSize = 20
MinimizeButton.Parent = TitleBar

-- Container para o conteúdo (sem rolagem)
local ContentContainer = Instance.new("Frame")
ContentContainer.Size = UDim2.new(1, -10, 1, -60)
ContentContainer.Position = UDim2.new(0, 5, 0, 35)
ContentContainer.BackgroundTransparency = 1
ContentContainer.BorderSizePixel = 0
ContentContainer.ClipsDescendants = true
ContentContainer.Parent = Frame

-- Layout para organizar os elementos
local UIListLayout = Instance.new("UIListLayout")
UIListLayout.Padding = UDim.new(0, 10)
UIListLayout.Parent = ContentContainer

-- Texto fixo embaixo (créditos)
local Creditos = Instance.new("TextLabel")
Creditos.Size = UDim2.new(1, 0, 0, 30)
Creditos.Position = UDim2.new(0, 0, 1, -30)
Creditos.BackgroundTransparency = 1
Creditos.Text = "YouTube: RN_TEAM"
Creditos.TextColor3 = Color3.fromRGB(200, 200, 200)
Creditos.Font = Enum.Font.SourceSansBold
Creditos.TextSize = 16
Creditos.Parent = Frame

-- Frame de fundo para permitir arrastar por toda a interface
local BackgroundDrag = Instance.new("Frame")
BackgroundDrag.Size = UDim2.new(1, 0, 1, 0)
BackgroundDrag.BackgroundTransparency = 1
BackgroundDrag.BorderSizePixel = 0
BackgroundDrag.ZIndex = 0
BackgroundDrag.Parent = Frame

-- Função para arrastar a janela
local function update(input)
	local delta = input.Position - dragStart
	Frame.Position = UDim2.new(startPos.X.Scale, startPos.X.Offset + delta.X, startPos.Y.Scale, startPos.Y.Offset + delta.Y)
end

-- Conectar eventos de arraste à barra de título e ao fundo
local function connectDragEvents(frame)
	frame.InputBegan:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
			dragging = true
			dragStart = input.Position
			startPos = Frame.Position
			
			input.Changed:Connect(function()
				if input.UserInputState == Enum.UserInputState.End then
					dragging = false
				end
			end)
		end
	end)

	frame.InputChanged:Connect(function(input)
		if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
			dragInput = input
		end
	end)
end

-- Conectar eventos de arraste à barra de título e ao fundo
connectDragEvents(TitleBar)
connectDragEvents(BackgroundDrag)

UserInputService.InputChanged:Connect(function(input)
	if input == dragInput and dragging then
		update(input)
	end
end)

-- Função para minimizar/maximizar
local isMinimized = false
local originalSize = Frame.Size
local minimizedSize = UDim2.new(0, 250, 0, 30)

MinimizeButton.MouseButton1Click:Connect(function()
	isMinimized = not isMinimized
	
	if isMinimized then
		-- Minimizar
		local tween = TweenService:Create(
			Frame,
			TweenInfo.new(0.3, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
			{Size = minimizedSize}
		)
		tween:Play()
		ContentContainer.Visible = false
		Creditos.Visible = false
		BackgroundDrag.Visible = false
		MinimizeButton.Text = "+"
	else
		-- Maximizar
		local tween = TweenService:Create(
			Frame,
			TweenInfo.new(0.3, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
			{Size = originalSize}
		)
		tween:Play()
		ContentContainer.Visible = true
		Creditos.Visible = true
		BackgroundDrag.Visible = true
		MinimizeButton.Text = "-"
	end
end)

-- Botão estilo barra
local function CriarBotao(texto, callback)
	local Botao = Instance.new("TextButton")
	Botao.Size = UDim2.new(1, 0, 0, 35)
	Botao.BackgroundColor3 = Color3.fromRGB(50, 50, 50)
	Botao.Text = texto
	Botao.TextColor3 = Color3.fromRGB(255, 255, 255)
	Botao.Font = Enum.Font.SourceSansBold
	Botao.TextSize = 18
	Botao.ZIndex = 1
	Botao.Parent = ContentContainer
	Instance.new("UICorner", Botao).CornerRadius = UDim.new(0, 6)

	-- efeito hover
	Botao.MouseEnter:Connect(function()
		Botao.BackgroundColor3 = Color3.fromRGB(80, 80, 80)
	end)
	Botao.MouseLeave:Connect(function()
		Botao.BackgroundColor3 = Color3.fromRGB(50, 50, 50)
	end)

	Botao.MouseButton1Click:Connect(callback)
	return Botao
end

-- Toggle (checkbox)
local ToggleContainer = Instance.new("Frame")
ToggleContainer.Size = UDim2.new(1, 0, 0, 30)
ToggleContainer.BackgroundTransparency = 1
ToggleContainer.ZIndex = 1
ToggleContainer.Parent = ContentContainer

local Toggle = Instance.new("TextButton")
Toggle.Size = UDim2.new(1, 0, 1, 0)
Toggle.BackgroundTransparency = 1
Toggle.Text = "Auto Mythical"
Toggle.TextColor3 = Color3.fromRGB(255, 255, 255)
Toggle.Font = Enum.Font.SourceSansBold
Toggle.TextSize = 18
Toggle.TextXAlignment = Enum.TextXAlignment.Left
Toggle.ZIndex = 1
Toggle.Parent = ToggleContainer

local Box = Instance.new("Frame", Toggle)
Box.Size = UDim2.new(0, 20, 0, 20)
Box.Position = UDim2.new(1, -25, 0.5, -10)
Box.BackgroundColor3 = Color3.fromRGB(40, 40, 40)
Box.ZIndex = 1
Instance.new("UICorner", Box).CornerRadius = UDim.new(0, 4)

local Checked = false
Toggle.MouseButton1Click:Connect(function()
	Checked = not Checked
	if Checked then
		Box.BackgroundColor3 = Color3.fromRGB(0, 200, 0)
		_G.auto = true

while _G.auto do
local args = {
	"Eggs",
	"RequestPurchase",
	{
		PetsToAutoDelete = {
			"Gummy Bear",
			"Cotton Sheep",
			"Candy Cow",
			"Bubblegum Dragon"
		},
		EggAmount = "30",
		EggName = "Candy Basket"
	}
}
game:GetService("ReplicatedStorage"):WaitForChild("Events"):WaitForChild("InvokeServerAction"):InvokeServer(unpack(args))
    wait(0.1)
end
	else
		Box.BackgroundColor3 = Color3.fromRGB(40, 40, 40)
		_G.auto = false

while _G.auto do
local args = {
	"Eggs",
	"RequestPurchase",
	{
		PetsToAutoDelete = {
			"Gummy Bear",
			"Cotton Sheep",
			"Candy Cow",
			"Bubblegum Dragon"
		},
		EggAmount = "30",
		EggName = "Candy Basket"
	}
}
game:GetService("ReplicatedStorage"):WaitForChild("Events"):WaitForChild("InvokeServerAction"):InvokeServer(unpack(args))
    wait(0.1)
end
	end
end)

-- Caixa numérica (Walk Speed)
local WalkContainer = Instance.new("Frame")
WalkContainer.Size = UDim2.new(1, 0, 0, 30)
WalkContainer.BackgroundTransparency = 1
WalkContainer.ZIndex = 1
WalkContainer.Parent = ContentContainer

local WalkLabel = Instance.new("TextLabel")
WalkLabel.Size = UDim2.new(0.6, 0, 1, 0)
WalkLabel.BackgroundTransparency = 1
WalkLabel.Text = "coin infinito"
WalkLabel.TextColor3 = Color3.fromRGB(255, 255, 255)
WalkLabel.Font = Enum.Font.SourceSansBold
WalkLabel.TextSize = 18
WalkLabel.TextXAlignment = Enum.TextXAlignment.Left
WalkLabel.ZIndex = 1
WalkLabel.Parent = WalkContainer

local WalkBox = Instance.new("TextBox")
WalkBox.Size = UDim2.new(0.3, 0, 1, 0)
WalkBox.Position = UDim2.new(0.65, 0, 0, 0)
WalkBox.BackgroundColor3 = Color3.fromRGB(50, 50, 50)
WalkBox.Text = "20"
WalkBox.TextColor3 = Color3.fromRGB(255, 255, 255)
WalkBox.Font = Enum.Font.SourceSansBold
WalkBox.TextSize = 18
WalkBox.ZIndex = 1
WalkBox.Parent = WalkContainer
Instance.new("UICorner", WalkBox).CornerRadius = UDim.new(0, 6)

WalkBox.FocusLost:Connect(function()
	local val = tonumber(WalkBox.Text)
	if val then
		-- 🔹 Monta os argumentos
		local args = {
			"Eggs",
			"RequestPurchase",
			{
				PetsToAutoDelete = {},
				EggAmount = tostring(val), -- usa o valor digitado
				EggName = "Basic"
			}
		}

		-- 🔹 Envia pro servidor
		game:GetService("ReplicatedStorage"):WaitForChild("Events")
			:WaitForChild("InvokeServerAction"):InvokeServer(unpack(args))

		print("Enviado pro evento remoto:", val)
	else
		WalkBox.Text = "20"
	end
end)

-- Botão principal
local b1 = CriarBotao("nada", function()
	print("Steal Best Fish clicado")
end)

-- Ajustar o tamanho do container baseado no conteúdo
UIListLayout:GetPropertyChangedSignal("AbsoluteContentSize"):Connect(function()
    ContentContainer.CanvasSize = UDim2.new(0, 0, 0, UIListLayout.AbsoluteContentSize.Y)

end)
