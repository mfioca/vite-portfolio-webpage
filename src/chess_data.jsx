import './chess_dashboard/Chess.css';
import ChessSectionBoundary from './chess_dashboard/ChessSectionBoundary.jsx';
import GameArchiveSection from './chess_dashboard/GameArchiveSection.jsx';
import OpponentDataSection from './chess_dashboard/OpponentDataSection.jsx';
import GameDataSection from './chess_dashboard/GameDataSection.jsx';
import MoveDataSection from './chess_dashboard/MoveDataSection.jsx';
import ChessSetupSection from './chess_dashboard/ChessSetupSection.jsx';
import TimedGameData from './chess_dashboard/TimedGameData.jsx';
import TimedGameMoveData from './chess_dashboard/TimedGameMoveData.jsx';
import TimedGameOpponentData from './chess_dashboard/TimedGameOpponentData.jsx';
import { IntroSection, DividerLine } from './SharedComponents';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';


const ChessDashboard = () => {

  return (
    <div className="chess-body standard-padding-margin">
      <IntroSection title="Chess Analysis Dashboard">
        <p>
          This dashboard presents a multi-layered analysis of games played primarily against chess bots and coaches on&nbsp;
          <a
            href="https://www.chess.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-body"
          >
            Chess.com
          </a>.
          All data is pulled from a connected Google Sheets document using a custom script, keeping charts and tables up to date as new games are logged. Data is captured via a custom bookmarklet and grouped by opponent rating to surface performance trends.
        </p>
        <p>
          Explore metrics across three tabs—game stats, opponent insights, and move quality breakdowns—using sortable tables and interactive charts. Visualizations update automatically as new games are added to the tracking sheet.
        </p>
        <p>
          <strong>Data integrity note:</strong> All games included here are played under strict conditions: no engine analysis assistance, no hints that significantly alter the outcome of a game, and no intentional undo/takebacks used to improve a position.
        </p>
        <div className="under-construction-warning">
          <p>
            <strong>Note:</strong> This dashboard is still under construction. Features, layout, and visualizations may continue to evolve as more data and analysis tools are integrated.
          </p>
          <p>
            Data is pulled live from an active spreadsheet and may occasionally be in an editing state, which can affect how data or graphs load.
          </p>
        </div>
      </IntroSection>
      <DividerLine />
      <ChessSetupSection />
      <DividerLine />
      <div className="standard-padding-margin-center base-max-width">
        {/* Force rendering preserves loading all six sections upfront. */}
        <Tabs className="standard-tabs" forceRenderTabPanel>
          <TabList className="grid-tablist">
            <Tab>Non-Time Control</Tab>
            <Tab>Time Control</Tab>
          </TabList>
          <DividerLine />
          <TabPanel>
            <Tabs className="nested-tabs" forceRenderTabPanel>
              <TabList className="grid-tablist">
                <Tab>Game Data</Tab>
                <Tab>Opponent Data</Tab>
                <Tab>Move Data</Tab>
              </TabList>

              <TabPanel>
                <ChessSectionBoundary sectionName="Game Data">
                  <GameDataSection />
                </ChessSectionBoundary>
              </TabPanel>
              <TabPanel>
                <ChessSectionBoundary sectionName="Opponent Data">
                  <OpponentDataSection />
                </ChessSectionBoundary>
              </TabPanel>
              <TabPanel>
                <ChessSectionBoundary sectionName="Move Data">
                  <MoveDataSection />
                </ChessSectionBoundary>
              </TabPanel>
            </Tabs>
          </TabPanel>

          <TabPanel>
            <Tabs className="nested-tabs" forceRenderTabPanel>
              <TabList className="grid-tablist">
                <Tab>Game Data</Tab>
                <Tab>Opponent Data</Tab>
                <Tab>Move Data</Tab>
              </TabList>

              <TabPanel>
                <ChessSectionBoundary sectionName="Time Control Game Data">
                  <TimedGameData />
                </ChessSectionBoundary>
              </TabPanel>
              <TabPanel>
                <ChessSectionBoundary sectionName="Time Control Opponent Data">
                  <TimedGameOpponentData />
                </ChessSectionBoundary>
              </TabPanel>
              <TabPanel>
                <ChessSectionBoundary sectionName="Time Control Move Data">
                  <TimedGameMoveData />
                </ChessSectionBoundary>
              </TabPanel>
            </Tabs>
          </TabPanel>
        </Tabs>
      </div>
      <DividerLine />
      <ChessSectionBoundary sectionName="Game Archive">
        <GameArchiveSection />
      </ChessSectionBoundary>
    </div>
  );
};

export default ChessDashboard;