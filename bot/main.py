import os, asyncio
from aiogram import Bot, Dispatcher, types
from aiogram.filters import CommandStart
from aiogram.utils.keyboard import InlineKeyboardBuilder
from dotenv import load_dotenv

load_dotenv()

BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")  # уже есть в .env backend, но для бота зададим отдельно
WEBAPP_URL = os.getenv("WEBAPP_URL", "https://skilllink.milosecp.beget.tech")

bot = Bot(BOT_TOKEN)
dp = Dispatcher()

@dp.message(CommandStart())
async def start(m: types.Message):
    kb = InlineKeyboardBuilder()
    kb.row(types.InlineKeyboardButton(
        text="Открыть приложение",
        web_app=types.WebAppInfo(url=WEBAPP_URL)
    ))
    await m.answer("Жми, чтобы открыть мини-приложение 👇", reply_markup=kb.as_markup())

async def main():
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())